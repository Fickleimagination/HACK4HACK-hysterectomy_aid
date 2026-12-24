# Later run, after a fix

24 December 2026, just after 10:14 PM IST, commit `2baa6d3`. This is not a new score: the first run in [RESULTS.md](RESULTS.md) stays as it was. The fix was made after seeing those results, so these cases can't count as fresh evidence.

**What changed in `api/voice.py`**
- "None" for problems or treatments now needs a quote in which she says so. If she did not mention it, it is "missing".
- Naming the operation ("remove the womb") is never kept as the reason for it.

**Voice part only, run once each** (answers in `later-run.json`)

| # | First run | Now |
|---|---|---|
| 15 | Right: she says she had no treatment | Still right |
| 17 | "Remove the womb" as the reason | Reason "missing"; danger sign unchanged |
| 18 | "No treatment", which she never said | Treatment "missing"; danger sign unchanged |
| 19 | "No treatment", which she never said | Treatment "missing" |

In case 19 the app now also gives "missing" for problems, because she mentioned none. The expected answer there was an empty list, so `score.py` marks that one detail "unclear". The expected answer was not changed.
