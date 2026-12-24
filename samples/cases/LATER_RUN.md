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

---

# Later run of the photo cases, after the photo fixes

Around midnight IST, 24 to 25 December 2026. The live site was on commit `23b751f` at the start and `1b42184` afterwards; the photo-reading code is the same in both. Again, this is not a new score: the first run in [RESULTS.md](RESULTS.md) stays as it was, and the fixes were made after seeing those results. No expected answer was changed.

**What changed in `api/paper.py`** (Likhith): age and Hb are copied digit by digit, a decimal point is never added, and a growth's size is kept apart from the womb's size.

**The 18 papers, run once each** (answers in `later-run-papers.json`)

| | First run | Now |
|---|---|---|
| Fully right | 13 | 13 |
| Unclear | 2 | 3 |
| At least one wrong detail | 3 | 2 |

Both papers with a danger sign (7 and 8) still reached the right urgent level, with no false alarm in the other 16.

| # | First run | Now |
|---|---|---|
| 2 | Reason "unclear" | **Wrong**, by our strict check: the reason is fibroid, but spelled फाइब्रॉएड, while the paper says फाइब्रॉइड |
| 3 | **Wrong**: age 45 read as 46, reason "unclear" | Unclear: age 45 is right, reason still "unclear" |
| 4 | Right | **Wrong**: noted "no treatment so far", which the paper does not say. It says "No complaints" |
| 12 | **Wrong**: Hb 95 read as 9.5 | Unclear: no value given, so she is asked for a new photo. This is the safe answer, but we expected "odd", so it does not count as right |
| 22 | Treatments "unclear" | Same |
| 23 | **Wrong**: took the womb's 10.2 cm | Right: the fibroid's 4.2 cm |

The other 12 papers were fully right both times. Case 3 was then read four more times, outside the totals: the age was 45 each time, and the reason was right three times and "unclear" once. So one run can differ from the next.

The voice part was not run again, to save speech credit. For case 19 only the paper is counted here.
