# Project

Voice-first web app (Hindi and Marathi) for women sugarcane cutters told to have a hysterectomy. It says what her paper says, what the ICMR rule says, and three questions to ask a doctor. It never tells her whether to have surgery. It must work on 2G and a cheap phone.

# Stack

- Plain HTML/JS in `public/`. No framework, no build step, no `package.json`.
- One FastAPI app in `main.py`, on Render (main link) and Vercel (backup). Gemini API and Sarvam. No database. Ask before adding a dependency.
- Vercel serves `public/` itself. Never mount it in `main.py`. `run_local.py` does that on Render and on a laptop.
- `content/` and `samples/` are read only by the server, with paths relative to the main folder. Anything the phone loads goes under `public/`.
- Free to run. Gemini API free tier, model `gemini-3.5-flash-lite`, with `gemini-3.1-flash-lite` as backup, reads photos (two separate reads), pulls answers out of speech text and sorts the reason. Sarvam does speech to text on its free signup credit.
- Never link a billing account to the Gemini project, because that moves it to the paid tier.
- Free-tier limits are shared by the whole project, not per key. If Gemini or Sarvam refuses a call or times out, say "please try again". Never fill in a value. Use `?mock=1` for screen work, to save calls.
- Log the time and tokens of each AI call.
- Keys: `GEMINI_API_KEY` and `SARVAM_API_KEY`, set in Render, in Vercel and in a local `.env.local`. Read them on the server only.

# Owners

| | Person | Folders and files |
|---|---|---|
| 1 Read | Likhith | `public/paper`, `public/safety` (privacy, exit, pressure), `api/paper.py`, `main.py`, `public/index.html` |
| 2 Listen | Bhavyaa | `public/voice`, `public/content` (danger questions, sentences, audio), `api/voice.py` |
| 3 Guide | Manya | `public/advice`, `content` (ICMR rules, hospitals), `api/advice.py`, `README.md` |

Only edit the folders of the person you are helping.

# How parts connect

- Shared case file format: `samples/case.json`. Read it first. Never change it unless all three have agreed.
- It lives in the phone's memory, travels with each request, and disappears on exit.
- Each screen exports `start(caseFile, done)` and calls `done(caseFile)`.
- Each route (`/api/paper`, `/api/voice`, `/api/advice`) takes the case file and returns only its own part.
- `?mock=1` loads the sample case.
- `/api/advice?score=1` also returns the score. The screen takes it out again, so it never goes in the case file.
- Code passes sentence and question IDs, never new sentences.

# Case file rules

Each feature writes only its own part: Listen writes `danger` and `voice`, Read writes `paper`, Guide writes `advice`.

**Status words**
- `read`: a clear value was found.
- `unclear`: something is there, but the two readings disagree or it can't be made out. `value` is null.
- `missing`: not mentioned. `value` is null.
- `odd`: read, but outside the expected range. Ask for a new photo or a health worker.

Guide picks a rule only from values that are `read` and `confirmed: true`. Danger is the exception: any danger sign counts, confirmed or not.

**symptoms**: a list of codes. `[]` with `read` means the paper or the woman clearly said "no symptoms". Not mentioned is `missing`, never `[]`.
Codes: `heavy_bleeding`, `irregular_bleeding`, `white_discharge`, `pain`, `other`, plus any danger code below.

**treatments_tried**: a list such as `[{"name": "tablets", "result": "failed"}]`. `result` is `failed`, `helped` or `unknown`. `[]` with `read` means clearly none tried.

**danger.signs and danger_signs** use these codes:
- Go now: `soaking_pads`, `hb_below_7`, `severe_pain`, `cannot_pass_urine`
- See a doctor soon: `bleeding_after_menopause`, `bleeding_after_sex`, `possible_cancer`

Read adds `hb_below_7` if EITHER of its two readings is below 7, even when the Hb value itself is `unclear`.

**danger.get_checked** holds milder signs and every "not sure": `discharge`, `possible_pregnancy`, or `not_sure:<code>`.

**advice.stop**: `null`, `"go_now"` or `"see_doctor_soon"`. When it is not null, no ICMR rule is shown.

**advice.get_checked**: Guide copies `danger.get_checked` and adds `white_discharge` whenever discharge appears in any reason or symptoms, even if it is unconfirmed or the danger question was skipped. `s_get_checked` then plays first.

If paper and voice disagree on a value, treat it as `unclear`.

# Safety rules

- AI reads and sorts. Fixed code decides urgency and which ICMR rule applies.
- When two readings disagree or a value is doubtful, return `unclear`. Never guess a value.
- The score counts how many points in the government guidelines are clear in her case. Gemini judges some points, twice; fixed code checks the answers and counts. It never says how much she needs the operation, a full score is never a "go ahead", and it can't change the urgency, the ICMR rule or the second opinion. No score with a danger sign or without two AI answers.
- A treatment counts as failed in an ICMR rule only if both AI answers say it was a real treatment. Iron, vitamins or a scan do not count.
- Check danger before the photo and again after read-back. Danger always comes before any ICMR rule, and nothing read later can make a case less urgent.
- White discharge always gets "please get this checked" first.
- Never cut the pressure screen in `public/safety`. It is fixed and works offline. It shows for everyone who says "Yes" to "Are you alone?", right after the danger questions, unless the urgent screen has already ended the flow. "No", "Skip" or any other answer skips it, with no message. The first screen says "Is anyone forcing you? This is your decision. You can ask for time", with Yes, No and Not sure. No goes on. Yes or Not sure opens "Who can help you?", with 181, 112 and 15100, one line on what each is for, and a button to continue. No sound plays until she taps "Tap to hear", and it stops on any button or Exit. Her answer only picks the next screen: it is never saved, never goes in the case file and never goes to the server.
- Say "do not delay" only for danger signs or possible cancer, never for a reason ICMR lists for surgery.
- Never write new medical text or say "you're fine", "you don't need surgery" or "the doctor is wrong".
- Every answer ends with "ask a doctor these questions".
- No sound ever plays by itself. On the language and "Are you alone?" screens, "Tap to hear" reads only the choices on the screen and which button is which, nothing about pressure or surgery. One tap leaves and clears the case.
- Never store or log photos, audio or answers.
- Never put API keys in `public/` or in git.
- Made-up papers and voices only. Never real patient papers, names, Aadhaar, bank details or OTPs. On the free tier, Google uses what we send to improve its products, and people may read it.
- The README must say this, and that the app needs a paid, private AI plan before any real patient uses it.

# Size limits

First page under 50 KB. Photos start at about 40 KB; also test 80 and 120 KB. Voice clips under 20 seconds.

# Current status

Live link: https://sahi-sawaal.onrender.com (backup: https://sahi-sawaal.vercel.app). Both deploy from `main`. Vercel's free plan allows 100 deployments a day, so batch pushes.
Working:
- Guide, connected as the last step of the app: reason sorting, ICMR rules, three doctor questions, score with next steps, "Show this to my doctor". `/advice/why.html` shows judges how an answer was reached. Details in `public/advice/README.md`; tests in `content/README.md`.
- Guide on real Gemini, 24 December 2026, made-up cases we wrote ourselves: reasons sorted 28 of 28 right, with no missed danger; score points 28 of 28 right (14 cases), none too high. About 4 seconds each. The AI's instructions were improved using these same cases, so new cases may do worse.
- These tests hit the free limit (429) twice. The backup model answered, but don't run them during a demo or a recording.

Not done:
- Bhavyaa confirmed Guide's Hindi and Marathi wording, including the hospital screens. No doctor has checked it.
- Guide has recordings in Hindi and Marathi. The phone's own voice reads it in English. Hospital distances are shown, not read, in the recordings.
- Guide has not been tried on a real phone or on 2G.

Broken:
