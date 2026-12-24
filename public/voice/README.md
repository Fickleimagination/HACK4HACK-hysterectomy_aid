# Voice (owner: Listen)

Status: danger check, urgent screen and voice answer are real. Made-up voices only: clips go to Sarvam, and the text goes to Gemini.

Try it alone: `/voice/try.html`. It opens in English; add `?lang=hi` or `?lang=mr`. Add `?mock=1`, `?voice=danger` or `?voice=unclear` for fake answers that use no AI credit.

`POST /api/voice?lang=mr` takes the clip itself as the body, not the case file, to save data on 2G. It returns only the `voice` part.
`voice.reason.value` and treatment names are her own words, so they can be in Hindi, Marathi or English.

## Connecting it

The page needs `<main id="app"></main>`. Each screen replaces what is inside it, so keep the exit button outside.

```js
import { start as danger } from '/voice/danger.js';
import { start as voice } from '/voice/voice.js';
import { checkDanger } from '/voice/urgent.js';

danger(caseFile, next);       // after the privacy question
voice(caseFile, next);
checkDanger(caseFile, next);  // after the paper read-back
```

`next(caseFile)` runs only when there is no danger sign. Otherwise the urgent screen shows and the flow ends there.
Set `caseFile.lang` to `en`, `hi` or `mr` first. Anything else shows English. Import all three when the page opens, so the danger check still works if the signal drops.

Wording lives in `public/content/listen.js` and is still a draft.

Offline: importing `danger.js` also turns on `public/sw.js`. After one visit, the page, every file it imports and the recordings open in airplane mode. Each version is saved whole, so old and new files never mix. After a push, a returning visitor first sees the saved version, then the page reloads itself once the new one is ready, unless she has already tapped something. On a laptop nothing is saved. Import files with a plain `'./file.js'` path, so they are found and saved. Name picture files by their full path in quotes, such as `'/pictures/bleeding.webp'`, and they are saved too. `/api` is never saved.

Sound: `...hearButton(id, lang)` adds a "Tap to hear" button, or nothing if that sentence has no recording yet. More ids play after the first: `hearButton(code, lang, 'buttons')`. Nothing plays by itself.

Her answers read back: `/api/voice` also returns `pass`, a signature for each detail it understood. `POST /api/voice/say` speaks a detail in our voice only with that signature, within 15 minutes and a few times each, so it can't be used as an open text-to-speech address. It is asked for only when she taps (about 20 KB), and stores nothing. If it fails, the phone's own voice reads the screen. `pass` never goes in the case file.
