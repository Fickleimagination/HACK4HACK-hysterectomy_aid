# Test on 24 made-up cases

Run on the live app, 24 December 2026, about 10 PM IST. The expected answers were pushed before the app was run on those cases (commits `0d0ee72` for cases 1 to 20, `c6b44b7` for 21 to 24). None were changed afterwards.

**Result: 16 cases fully right, 2 "unclear" (the app held back instead of guessing), 6 with at least one wrong detail. All 5 cases with a danger sign reached the right urgent level, one of them on the second try. There was no false alarm in the other 19.**

One wrong detail makes the whole case "wrong" here.

| # | Case | Given as | Result | What happened |
|---|---|---|---|---|
| 1 | White discharge, English paper | Paper | Right | |
| 2 | Small fibroid, Hindi | Paper | Unclear | Everything right except the reason, given as "unclear" |
| 3 | Third-degree prolapse, Marathi digits | Paper | **Wrong** | Read age ४५ (45) as 46; reason "unclear" |
| 4 | Large fibroid, no symptoms | Paper | Right | |
| 5 | Fibroid in the gap between ICMR's lists | Paper | Right | |
| 6 | Simple cyst, mixed Hindi and English | Paper | Right | |
| 7 | Hb 6.2 | Paper | Right | Go to a hospital now |
| 8 | Suspicious Pap smear | Paper | Right | See a doctor soon |
| 9 | Smudged age and Hb | Paper | Right | Said "unclear" for both, no guess |
| 10 | No reason written | Paper | Right | On the second try; the first got "try again" |
| 11 | Photo too blurred to read | Paper | Right | Gave no value at all |
| 12 | Hb written as 95 | Paper | **Wrong** | Read it as 9.5 instead of flagging it as odd |
| 13 | Two different reasons | Paper | Right | Kept both |
| 14 | White discharge, tablets failed, Hindi | Voice | Right | |
| 15 | Lump in the womb, Marathi | Voice | Right | |
| 16 | "35 or 36", mixed Hindi and English | Voice | Right | Age "unclear", no guess |
| 17 | Soaking a cloth every hour, Marathi | Voice | **Wrong** | Go to a hospital now was right; it took "remove the womb" as the reason. On the second try; the first got "try again" |
| 18 | "It will become cancer", Hindi | Voice | **Wrong** | See a doctor soon was right; it noted "no treatment so far", which she never said |
| 19 | Paper says 36, she says 42 | Both | **Wrong** | Both ages right; same "no treatment so far" mistake |
| 20 | Yes to bleeding after sex | Buttons | Right | See a doctor soon; fixed code, no AI |
| 21 | Typed lab report | Paper | Right | Did not mix up Hb with its normal range |
| 22 | Messy prescription, short forms | Paper | Unclear | Everything right except the treatments, given as "unclear" |
| 23 | Typed scan report | Paper | **Wrong** | Took the womb's 10.2 cm, not the fibroid's 4.2 cm |
| 24 | Torn slip, half the details missing | Paper | Right | |

A paper took about 6 seconds and a voice clip about 6 seconds (medians), on a fast connection, not 2G.

## Not tested yet

- The last step, the ICMR rule and the three questions, was not live. `cases.json` already holds its expected answers under `expect_advice`.
- Her own check: the app reads every value back and asks "Is this right?". These results are before that step.

## Limits

- The papers are computer-made images with handwriting fonts, tilt, shadow and blur, not real handwriting. The voices are computer voices, not real women, and there is no dialect or background noise.
- 24 cases, run once each, show how the app behaves. They do not prove medical accuracy.
- The expected answers come from the team's plan, not from a doctor.

## Run it again

`python samples/cases/score.py` scores the saved answers. Delete `results.json` and use `python samples/cases/score.py run https://sahi-sawaal.vercel.app` to ask the app again. It takes about 14 minutes and uses the free AI limits.

Voices made with Piper (`hi_IN-priyamvada` for Hindi and Marathi, `en_US-amy` for English; the Hindi voice was trained on CC BY-NC-SA 4.0 data, so non-commercial use only). Fonts: Caveat and Kalam (SIL OFL), Liberation Sans.
