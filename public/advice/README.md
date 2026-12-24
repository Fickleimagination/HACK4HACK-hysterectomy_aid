# Advice (owner: Guide)

`advice.js` exports `start(caseFile, done)`. It sends the case file to `/api/advice`, writes `caseFile.advice` and shows the answer. `done` is optional, because this is the last screen. If the reason itself is a danger sign, it shows Listen's urgent screen instead.

`sentences.js` holds the words for every `s_` and `q_` ID. DRAFT: no speaker or doctor has checked them.

- Try it alone: `/advice/try.html?mock=1`, plus `&lang=hi` or `&lang=mr`. For the real sorter: `/advice/try.html?reason=fibroid&cm=4`. The other options are listed in the file.
- For judges: `/advice/why.html` shows every step from her words to the ICMR rule and the score.

## Score and next steps

The score says how many points in the government guidelines are clear in her case, such as "3 of 5". It never says if she needs the operation, and a full score is not a "go ahead". It is our own count, not a validated medical score. The checklist comes from the health ministry's audit list; `content/guideline.json` has the exact line and page for each point.

| Point | Who decides if it is clear |
|---|---|
| Reason for the operation | Gemini, twice |
| How the reason fits her problems | Gemini, twice |
| Treatment so far, and if it helped | Gemini sorts it (iron or a scan is not a treatment), fixed code needs a known result |
| Her age | Fixed code |
| Size (fibroid, cyst) or degree (womb coming down) | Size: fixed code. Degree: Gemini, twice |

Limits on the AI, all in `score_case` in `api/advice.py`:

- It never gives a number. Fixed code counts.
- Both answers must agree, and must quote her own words. Otherwise the point is not clear.
- It is sent only the reason, plus the problems and treatments she confirmed.
- If ICMR lists the reason as one not to operate for, "fits her problems" can't be clear, so the score can't be full.
- With a danger sign, or without two answers, there is no score. She still gets her steps.
- The ICMR rule counts a treatment as failed only if both AI answers call it a real treatment. Iron tablets that did not help lead to "not sure", not to ICMR's list for surgery.
- The score can't change the urgency, the ICMR rule, "get this checked" or the second opinion.

`plan.js` picks the steps by fixed rules, in this order: get checked, second opinion, what the doctor should write down, what she should tell the doctor, three questions. The score only decides which unclear points she asks about. It is not added to the case file.

## Recordings

Until every line of an answer has a recording, the phone's own voice reads it. To switch, add clips to `public/content/audio/<language>/` and their names to `AUDIO` in `public/content/listen.js`. Names are the sentence and question IDs, plus one short clip for each thing to get checked: `c_white_discharge`, `c_possible_pregnancy`, `c_soaking_pads`, `c_severe_pain`, `c_cannot_pass_urine`, `c_bleeding_after_menopause` and `c_bleeding_after_sex`. The next-step screen also needs its `p_` IDs and one clip for each fact: `f_reason`, `f_age`, `f_fit`, `f_treatments_tried`, `f_size` and `f_degree`. Then the score lines: `score_0_4` to `score_4_4`, `score_0_5` to `score_5_5`, `score_note` and `no_score`.
