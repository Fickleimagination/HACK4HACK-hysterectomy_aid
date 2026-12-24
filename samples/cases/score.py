"""Runs the 20 made-up cases on the app and compares the results with cases.json.

  python samples/cases/score.py run https://sahi-sawaal.vercel.app   asks the app, slowly, one case at a time
  python samples/cases/score.py                                      scores the saved results.json again, no calls

Each paper costs two Gemini calls, and each voice clip one Sarvam and one Gemini call. Cases that
already have a saved result are not asked again. Delete a case from results.json to repeat it.
"""
import json
import subprocess
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).parent
CASES = json.loads((HERE / "cases.json").read_text("utf-8"))["cases"]
SAVED = HERE / "results.json"
GAP = 25  # seconds between requests, to stay far below the free limits and the host's bot check


def ask(url, body, mime):
    started = time.monotonic()
    request = urllib.request.Request(url, data=body, headers={"Content-Type": mime, "User-Agent": "sahi-sawaal-team-test"})
    try:
        with urllib.request.urlopen(request, timeout=70) as response:
            answer = json.load(response)
    except urllib.error.HTTPError as error:
        text = error.read().decode("utf-8", "replace")
        try:
            answer = json.loads(text)
        except ValueError:
            sys.exit(f"Stopped: HTTP {error.code} that is not from our app, perhaps the bot check. Try much later.")
    return {"seconds": round(time.monotonic() - started, 1), "answer": answer}


def run(site):
    results = json.loads(SAVED.read_text("utf-8")) if SAVED.exists() else {}
    for case in CASES:
        mine = results.setdefault(str(case["id"]), {})
        for part, mime in (("paper", "image/jpeg"), ("voice", "audio/wav")):
            if part not in case or part in mine:
                continue
            query = f"?lang={case['lang']}&show_text=true" if part == "voice" else ""
            mine[part] = ask(f"{site}/api/{part}{query}", (HERE / case[part]).read_bytes(), mime)
            SAVED.write_text(json.dumps(results, ensure_ascii=False, indent=1), "utf-8")
            print(case["id"], part, mine[part]["seconds"], "s", mine[part]["answer"].get("error", "ok"), flush=True)
            time.sleep(GAP)


def plain(text):
    return unicodedata.normalize("NFC", str(text)).casefold()


def check(name, want, got):
    """right, unclear (the app held back) or wrong (it stated something that is not so)."""
    if name == "danger_signs":
        if set(want) - set(got):
            return "MISSED DANGER"
        return "right" if set(want) == set(got) else "false alarm"
    if name == "seen_discharge":
        return "right" if want == got else "wrong"
    status, value = got["status"], got["value"]
    if status in want.get("status", []) and ("value" not in want or want["value"] == value):
        return "right"
    if status in ("unclear", "missing"):
        return "unclear"
    if "words_all" in want:
        return "right" if all(any(plain(w) in plain(value) for w in group) for group in want["words_all"]) else "wrong"
    if "codes" in want:
        extra = set(value) - set(want["codes"]) - set(want["also_allowed"])
        return "right" if set(want["codes"]) <= set(value) and not extra else "wrong"
    if "treatments" in want:
        ok = len(value) == len(want["treatments"]) and all(
            any(plain(w) in plain(g["name"]) for w in t["words"]) and g["result"] == t["result"]
            for t, g in zip(want["treatments"], value))
        return "right" if ok else "wrong"
    return "right" if status == "read" and value == want.get("value") else "wrong"


def stop_level(case_file):
    """The app's own danger rules, from public/voice/rules.js."""
    code = ("import {stopLevel} from " + json.dumps((HERE.parents[1] / "public/voice/rules.js").as_uri())
            + ";console.log(JSON.stringify(stopLevel(" + json.dumps(case_file) + ")))")
    return json.loads(subprocess.run(["node", "--input-type=module", "-e", code], capture_output=True, text=True, check=True).stdout)


def score():
    results = json.loads(SAVED.read_text("utf-8")) if SAVED.exists() else {}
    totals, report = {}, []
    for case in CASES:
        got, marks, notes, failed = {}, [], [], False
        case_file = {"danger": {"signs": []}}
        for part in ("paper", "voice"):
            if part not in case:
                continue
            answer = results.get(str(case["id"]), {}).get(part, {}).get("answer")
            if not answer or "error" in answer:
                failed = True
                continue
            case_file[part] = answer
            truth = case["expect"][part].get("true_values", {})
            for name, want in case["expect"][part].items():
                if name == "true_values":
                    continue
                mark = check(name, want, answer[name])
                if mark == "wrong" and name in truth:  # the blurred photo: a true reading is fine
                    value = answer[name]["value"]
                    real = truth[name]
                    if value == real or (isinstance(real, list) and any(w in plain(value) for w in real)):
                        mark = "right"
                marks.append(mark)
                if mark != "right":
                    shown = answer[name] if name in ("danger_signs", "seen_discharge") else [answer[name]["status"], answer[name]["value"]]
                    notes.append(f"{part}.{name}: {mark}, app gave {json.dumps(shown, ensure_ascii=False)}")
        for code, press in case.get("presses", {}).items():
            if press == "yes":
                case_file["danger"]["signs"].append(code)
        stop = None if failed else stop_level(case_file)
        if not failed:
            ok = stop == case["expect_advice"]["stop"]
            marks.append("right" if ok else "MISSED DANGER" if case["expect_advice"]["stop"] else "false alarm")
            if not ok:
                notes.append(f"urgent screen: app gave {stop}, expected {case['expect_advice']['stop']}")
        for mark in marks:
            totals[mark] = totals.get(mark, 0) + 1
        verdict = next((m for m in ("MISSED DANGER", "wrong", "false alarm", "unclear") if m in marks), "right")
        if failed:
            verdict = "no answer"
        report.append((case, verdict, stop, notes))
    for case, verdict, stop, notes in report:
        print(f"| {case['id']} | {case['title']} | {case['kind']} | {stop or 'none'} | {verdict} |")
        for note in notes:
            print("     ", note)
    print("cases:", {v: sum(r[1] == v for r in report) for v in sorted({r[1] for r in report})})
    print("single checks:", totals)


if __name__ == "__main__":
    if sys.argv[1:2] == ["run"]:
        run(sys.argv[2].rstrip("/"))
    score()
