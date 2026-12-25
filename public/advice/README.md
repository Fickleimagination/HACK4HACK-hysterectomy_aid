# Advice (owner: Guide)

`advice.js` exports `start(caseFile, done)`. It sends the case file to `/api/advice`, writes `caseFile.advice` and shows the answer. Without internet it shows three general questions for the doctor and the hospital list, and says to try again. `done` is optional, because this is the last screen. If the reason itself is a danger sign, it shows Listen's urgent screen instead.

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

Hindi and Marathi have recordings for every line here, in `public/content/audio/<language>/advice/` and `/hospitals/`, listed in `public/content/advice-audio.js`. Distances on the hospital screen are not recorded, so they are only shown. English is read by the phone's own voice. Each recording is tied to its exact words: if you change a line, the phone's voice reads that whole screen until the line is recorded again. Bhavyaa confirmed the Hindi and Marathi wording on 24 December 2026.
