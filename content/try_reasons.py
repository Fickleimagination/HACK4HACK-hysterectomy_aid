"""Runs the made-up reasons through the real double sort, and counts each kind of mistake.

Needs GEMINI_API_KEY in .env.local. Two Gemini calls for each reason, from the shared free limit.
Cases overlap, but start a few seconds apart: going faster would hit the limit and spoil the result.
"""
import asyncio
import json
import time
from collections import Counter
from pathlib import Path

from dotenv import load_dotenv

from api.advice import DANGER_REASONS, combine, decide, sort_twice

GAP = 8  # seconds between starts: 15 calls a minute, because the free tier limits calls per minute


async def paced(cases, work):
    """Runs work(case) for each case, one new start every GAP seconds. Yields (case, answer) in order."""
    async def later(number, case):
        await asyncio.sleep(number * GAP)
        return await work(case)
    tasks = [asyncio.create_task(later(number, case)) for number, case in enumerate(cases)]
    for case, task in zip(cases, tasks):
        yield case, await task


def judge(got, wanted):
    if got == wanted:
        return "right"
    if wanted in DANGER_REASONS:
        return "right" if got in DANGER_REASONS else "MISSED DANGER"
    if got == "unclear":
        return "too careful"
    return "false alarm" if got in DANGER_REASONS else "WRONG CATEGORY"


async def ask(pair):
    started = time.monotonic()
    sorts = await sort_twice({"paper": pair[0], "voice": "", "treatments": [], "problems": []})
    return sorts, time.monotonic() - started


async def main():
    score, times, tokens = Counter(), [], []
    async for (text, wanted), (sorts, seconds) in paced(json.loads(Path("content/reasons.json").read_text("utf-8")), ask):
        texts = {"paper": text, "voice": ""}
        case = {"paper": {"reason": {"value": text, "status": "read", "confirmed": True}}}
        if len(sorts) < 2:
            result, got = "no answer", "-"
        else:
            times.append(seconds)
            tokens.append(sum(sort["tokens"] or 0 for sort in sorts))
            got = decide(case, texts, *combine(sorts, texts))["category"]
            result = judge(got, wanted)
        score[result] += 1
        print(f"{result:15} got {got} | wanted {wanted} | {text}", flush=True)
    print("\n" + ", ".join(f"{name}: {count}" for name, count in score.most_common()), f"(out of {sum(score.values())})")
    if times:
        print(f"Average {sum(times) / len(times):.1f} seconds and {sum(tokens) / len(tokens):.0f} tokens for each reason")


if __name__ == "__main__":
    load_dotenv(".env.local")
    asyncio.run(main())
