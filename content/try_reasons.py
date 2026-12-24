"""Runs the made-up reasons through the real double sort, and counts each kind of mistake.

Needs GEMINI_API_KEY in .env.local. Two Gemini calls for each reason, from the shared free limit.
"""
import asyncio
import json
import time
from collections import Counter
from pathlib import Path

from dotenv import load_dotenv

from api.advice import DANGER_REASONS, combine, decide, sort_twice

WAIT = 9  # seconds between reasons, because the free tier limits calls per minute


def judge(got, wanted):
    if got == wanted:
        return "right"
    if wanted in DANGER_REASONS:
        return "right" if got in DANGER_REASONS else "MISSED DANGER"
    if got == "unclear":
        return "too careful"
    return "false alarm" if got in DANGER_REASONS else "WRONG CATEGORY"


if __name__ == "__main__":
    load_dotenv(".env.local")
    score, times, tokens = Counter(), [], []
    for text, wanted in json.loads(Path("content/reasons.json").read_text("utf-8")):
        texts = {"paper": text, "voice": ""}
        case = {"paper": {"reason": {"value": text, "status": "read", "confirmed": True}}}
        started = time.monotonic()
        sorts = asyncio.run(sort_twice(texts))
        if len(sorts) < 2:
            result, got = "no answer", "-"
        else:
            times.append(time.monotonic() - started)
            tokens.append(sum(sort["tokens"] or 0 for sort in sorts))
            got = decide(case, texts, *combine(sorts, texts))["category"]
            result = judge(got, wanted)
        score[result] += 1
        print(f"{result:15} got {got} | wanted {wanted} | {text}")
        time.sleep(WAIT)
    print("\n" + ", ".join(f"{name}: {count}" for name, count in score.most_common()), f"(out of {sum(score.values())})")
    if times:
        print(f"Average {sum(times) / len(times):.1f} seconds and {sum(tokens) / len(tokens):.0f} tokens for each reason")
