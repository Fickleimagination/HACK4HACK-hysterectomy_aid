# Voice (owner: Listen)

Status: the danger check and urgent screen are real. The voice answer is FAKE: no microphone, no server.

Try it alone: `/voice/try.html`. Add `?lang=mr` for Marathi, `?voice=danger` or `?voice=unclear` for other fake answers.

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
Set `caseFile.lang` to `hi` or `mr` first. Import all three when the page opens, so the danger check still works if the signal drops.

Wording lives in `public/content/listen.js` and is still a draft.
