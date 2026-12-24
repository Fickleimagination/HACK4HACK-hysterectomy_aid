"""Runs the made-up score cases through real Gemini, and counts each kind of mistake.

Needs GEMINI_API_KEY in .env.local. Two Gemini calls for each case, from the shared free limit.
"TOO HIGH" is the bad mistake: a point counted as clear when it is not. "too low" only means one
more question for the doctor. In scores.json, null means either answer is fair.
"""
import asyncio
import json
from collections import Counter
from pathlib import Path

from dotenv import load_dotenv

from api.advice import work_out
from content.try_reasons import paced


def ok(value):
    return {"value": value, "status": "read", "confirmed": True}


async def ask(row):
    reason, problems, treatment, *_ = row
    _, score, _ = await work_out({"paper": {
        "reason": ok(reason), "symptoms": ok(problems), "age": ok(45),
        "treatments_tried": ok([{"name": treatment, "result": "failed"}])}})
    return {check["id"]: check["clear"] for check in score["checks"]} if score else {}


async def main():
    count = Counter()
    async for (reason, problems, treatment, fit, treated), got in paced(json.loads(Path("content/scores.json").read_text("utf-8")), ask):
        for name, wanted in (("fit", fit), ("treatments_tried", treated)):
            result = ("no answer" if not got else "right" if wanted is None or got[name] == wanted
                      else "TOO HIGH" if got[name] else "too low")
            count[result] += 1
            print(f"{result:10} {name:17} {reason} | {', '.join(problems)} | {treatment}", flush=True)
    print("\n" + ", ".join(f"{name}: {number}" for name, number in count.most_common()), f"(out of {sum(count.values())})")


if __name__ == "__main__":
    load_dotenv(".env.local")
    asyncio.run(main())
