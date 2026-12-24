# Server content (owner: Guide)

- `icmr.json`: the ICMR limits, the source link and the exact ICMR line behind each `s_rule_` sentence. The logic is in `api/advice.py`.
- `phrases.json`: exact phrases that still count when Gemini can't answer twice. A longer or different text is never matched.
- `reasons.json`: 28 made-up reasons in English, Hindi and Marathi, each with the category it should get. Six are danger signs. Three should come out "unclear" because they give no reason or a trick, and one because it gives two.
- `python -m content.try_reasons`: runs those reasons through the real double sort (56 Gemini calls, about 4 minutes, paced for the free limit). It counts missed danger, wrong categories and "too careful" separately.
- `python -m unittest content.test_advice`: checks the fixed rules and the limits on the AI score, with no AI call.
- `guideline.json`: the health ministry guideline line and page behind each point of the score.
- `scores.json`: 14 made-up cases for the score. `python -m content.try_score` runs them through real Gemini (28 calls, about 2 minutes). "TOO HIGH" is the bad mistake.
- `node --test content/test_plan.mjs`: checks her next steps and that an odd score is never shown.
- `node --test content/test_hospitals.mjs`: checks which three government hospitals she is shown for each taluka. The list, its source and the distances are in `public/advice/hospital-list.js`.
