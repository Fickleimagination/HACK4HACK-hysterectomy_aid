import { AUDIO } from '../content/listen.js';
import { languageClips, screenClips } from '../content/screen-audio.js';
import { offlineClips } from '../content/advice-audio.js';
import { audioPath } from './hear.js';

// Asks sw.js to save this version of the app, so the next visit works in airplane mode.
// If a newer version arrives before she has touched the page, the page reloads to show it.
let touched = false;
['pointerdown', 'keydown'].forEach(type => addEventListener(type, () => { touched = true; }, { capture: true }));

async function send(message) {
  const worker = (await navigator.serviceWorker.ready).active;
  worker.postMessage({ page: location.pathname, sounds: [], ...message });
}

// Only the language she picked is saved, about 550 KB of recordings.
// "Are you alone?" and the pressure screen work offline too, so their recordings are saved with them.
// The last screen shows the questions for the doctor without internet, so those are saved too, last.
export function saveSounds(lang) {
  if (!('serviceWorker' in navigator)) return;
  send({ sounds: [...(AUDIO[lang] || []).map(id => audioPath(id, lang)), ...(screenClips(['alone'], lang) || []), ...(screenClips(['pressure'], lang) || []), ...(screenClips(['help'], lang) || []), ...(screenClips(['try_again'], lang) || []), ...offlineClips(lang)] }).catch(() => {});
}

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', event => {
    if (event.data === 'new-version' && !touched) location.reload();
  });
  navigator.serviceWorker.startMessages();
  // Offline is a bonus: a failure must not break the page.
  const start = () => navigator.serviceWorker.register('/sw.js').then(() => send({ sounds: languageClips() })).catch(() => {});
  if (document.readyState === 'complete') start();
  else addEventListener('load', start);
}
