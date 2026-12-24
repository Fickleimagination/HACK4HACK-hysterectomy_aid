# CLAUDE.md

A woman told to have her womb removed photographs her medical paper or describes it aloud. In Hindi or Marathi, she hears what it says, what the ICMR rule says, and three questions to ask a doctor. It must work on 2G and a cheap phone.

## Stack

- Plain HTML and JavaScript in `public/`. No framework, no build step, no `package.json`.
- One FastAPI app, `api.main:app`, for the `/api/...` routes, hosted on Vercel.
- Vercel serves `public/` itself. Never mount it in FastAPI. `public/paper/x.js` is served at `/paper/x.js`.
- `content/` and `samples/` are not served to the phone. Only server code can read them, with paths relative to the repo root. Anything the phone loads goes under `public/`: the danger questions, checked sentences and audio live in `public/voice/`.
- Claude API: reads photos (two separate reads), pulls answers out of speech text, sorts the reason. Start with Claude Opus 5.6 (`claude-opus-5-6`) for photos.
- Sarvam: speech to text.
- No database. Nothing about her is saved.
- Log the time and tokens of each AI call, never her photo, voice or values.

## Keys

Two environment variables, set in Vercel and in a local `.env` that is never committed:

- `ANTHROPIC_API_KEY`
- `SARVAM_API_KEY`

Read them on the server only. Never put a key in code, in `public/`, in a log or in chat.

## Folder owners

Change only your own folders. Ask the owner before touching theirs.

| Path | Holds | Owner |
|---|---|---|
| `public/paper/`, `api/paper.py` | Camera, read-back, double reading | Person 1 (Read) |
| `public/voice/`, `api/voice.py` | Privacy, danger questions and check, urgent screen, "your decision" screen, recording, playback, checked sentences and their audio | Person 2 (Listen) |
| `public/advice/`, `api/advice.py` | Answer, questions, hospitals | Person 3 (Guide) |
| `content/` | `rules.json`, `hospitals.json` (server only) | Person 3 (Guide) |
| `samples/` | Example cases, made-up papers, clips, messy reasons | All |
| `public/index.html`, `api/main.py` | Thin shell that joins the features | Built together, then Person 1 |

## Data format: the case file

All three features share one case file. It lives in the phone's memory, travels with each request, and disappears on exit.

```json
{
  "lang": "hi",
  "danger": { "done": true, "signs": [], "get_checked": [] },
  "paper": {
    "age":              { "value": 34, "unit": "years", "status": "read", "confirmed": true },
    "reason":           { "value": "white discharge", "status": "read", "confirmed": true },
    "symptoms":         { "value": ["white_discharge"], "status": "read", "confirmed": true },
    "treatments_tried": { "value": null, "status": "missing", "confirmed": false },
    "size_cm":          { "value": null, "status": "unclear", "confirmed": false },
    "size_weeks":       { "value": null, "status": "missing", "confirmed": false },
    "hb":               { "value": 9.5, "unit": "g/dL", "status": "read", "confirmed": true },
    "hospital":         { "value": null, "status": "missing", "confirmed": false },
    "danger_signs": []
  },
  "voice": {
    "age":              { "value": null, "status": "missing", "confirmed": false },
    "reason":           { "value": null, "status": "missing", "confirmed": false },
    "symptoms":         { "value": null, "status": "missing", "confirmed": false },
    "treatments_tried": { "value": null, "status": "missing", "confirmed": false },
    "danger_signs": []
  },
  "advice": {
    "stop": null,
    "get_checked": ["white_discharge"],
    "category": "white_discharge",
    "rule_ids": ["SECOND_OPINION_UNDER_40", "ICMR_REASON_NOT_TO"],
    "sentence_ids": ["s_get_checked", "s_rule_age", "s_rule_discharge", "s_ask_doctor"],
    "question_ids": ["q_other_treatment", "q_what_test", "q_second_opinion"],
    "source_url": "https://www.icmr.gov.in/icmrobject/uploads/STWs/1768382528_updatedhysterectomyforbenigngynaecologicalconditions.pdf"
  }
}
```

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

### How the features plug together

- Every screen exports `start(caseFile, done)` and calls `done(caseFile)` when finished.
- Every route (`/api/paper`, `/api/voice`, `/api/advice`) takes the case file and returns only its own part.
- `?mock=1` loads a sample case, so each feature runs alone.
- Pass sentence and question IDs, never free text. Only checked text and audio sit behind an ID.
- Nobody changes this format alone. All three agree first.

## Safety rules

- AI reads and sorts. Fixed code decides urgency and which ICMR rule applies.
- When two readings disagree or a value is doubtful, return `unclear`. Never guess.
- A danger sign always wins. Nothing read later can make a case less urgent.
- Never cut the "your decision" screen. It is fixed, works offline, and follows the danger questions for everyone not sent for urgent care: "Is anyone forcing you? This is your decision. You can ask for time", with 181, 112 and 15100. It takes no answer and adds nothing to the case file.
- Say "do not delay" only for danger signs or possible cancer, never for a reason ICMR lists for surgery.
- Never say "you're fine", "you don't need surgery" or "the doctor is wrong".
- Every answer ends with "ask a doctor these questions".
- No sound plays before she answers the privacy question. One tap leaves and clears the case.
- Made-up papers only. Never real patient papers, Aadhaar, bank details or OTPs.

## Size limits

First page under 50 KB. Photos start at about 40 KB; also test 80 and 120 KB. Voice clips under 20 seconds.
