# Paper (owner: Read)

Status: the photo read is real. The advice screen is still a SAMPLE. Made-up papers only: the photo goes to Google (Gemini) to be read.

Try it alone: `/paper/try.html`. It opens in English; add `?lang=hi` or `?lang=mr`. It shows the JSON, the photo size in KB and the seconds taken. Add `?mock=1`, `?paper=unclear` or `?paper=danger` for the fake result, which uses no AI credit and shows the SAMPLE labels. `?kb=40` or `?kb=120` changes the photo size target (default 80).

## On the phone

`paper.js` `start(caseFile, done)` opens the camera. `shrink.js` makes a JPEG of about 80 KB, longest side up to 1600 px, right way up, and sends it as the body of `POST /api/paper`. A wait screen shows, and it stops after 60 seconds. On failure: "please try again", a new photo button and Continue. If she exits or leaves the screen, the call is cancelled and any answer is ignored. `seen_discharge` is removed before saving, and when true `discharge` is added once to `danger.get_checked`. `readBack` asks yes or no for every value with status `read`.

## On the server

`api/paper.py` takes the JPEG (max 500 KB) and reads it twice, in two separate Gemini calls, each trying the backup model if the first is refused. If either read fails the answer is `try_again`. Fixed code then compares the reads:

- numbers must be equal, or the value is null and `unclear`
- only one read found a value: `unclear`
- reason: ignoring capitals, spaces and punctuation, if one contains the other the shorter is kept, otherwise `unclear`. Any letter outside Latin and Devanagari in either read: `unclear`
- symptoms and treatments: order ignored, different is `unclear`. "No treatment" needs a quote from the paper that says so, otherwise `missing`
- outside a plausible range: `odd` (age 15–100, size 0.5–40 cm, size 4–40 weeks, Hb 2–20)
- danger signs from either read are kept, and `hb_below_7` is added if either Hb is below 7, even when `hb` is `unclear`

It returns the paper part of `samples/case.json`, every `confirmed` false, plus `seen_discharge`. `hospital` is always `missing`. Only model, status, time and tokens are logged: never the photo or what was read.

Wording is in `public/safety/wording.js` and is still a draft.
