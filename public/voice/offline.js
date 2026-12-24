import { AUDIO } from '../content/listen.js';
import { audioPath } from './hear.js';

// Asks sw.js to save this version of the app, so the next visit works in airplane mode.
// If a newer version arrives before she has touched the page, the page reloads to show it.
let touched = false;
['pointerdown', 'keydown'].forEach(type => addEventListener(type, () => { touched = true; }, { capture: true }));

async function save() {
  await navigator.serviceWorker.register('/sw.js');
  const worker = (await navigator.serviceWorker.ready).active;
  const sounds = Object.keys(AUDIO).flatMap(lang => AUDIO[lang].map(id => audioPath(id, lang)));
  worker.postMessage({ page: location.pathname, sounds });
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data === 'new-version' && !touched) location.reload();
  });
  navigator.serviceWorker.startMessages();
  const start = () => save().catch(() => {}); // Offline is a bonus: a failure must not break the page.
  if (document.readyState === 'complete') start();
  else addEventListener('load', start);
}
