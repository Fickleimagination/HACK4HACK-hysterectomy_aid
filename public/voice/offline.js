import { AUDIO } from '../content/listen.js';
import { languageClips, screenClips } from '../content/screen-audio.js';
import { audioPath } from './hear.js';

// Asks sw.js to save this version of the app, so the next visit works in airplane mode.
// If a newer version arrives before she has touched the page, the page reloads to show it.
let touched = false;
['pointerdown', 'keydown'].forEach(type => addEventListener(type, () => { touched = true; }, { capture: true }));

async function send(message) {
  const worker = (await navigator.serviceWorker.ready).active;
  worker.postMessage({ page: location.pathname, sounds: [], ...message });
}

// Recordings are about 250 KB a language, so only the one she picked is saved.
// "Are you alone?" and the pressure screen work offline too, so their recordings are saved with them.
export function saveSounds(lang) {
  if (!('serviceWorker' in navigator)) return;
  send({ sounds: [...(AUDIO[lang] || []).map(id => audioPath(id, lang)), ...(screenClips(['alone'], lang) || []), ...(screenClips(['pressure'], lang) || []), ...(screenClips(['help'], lang) || [])] }).catch(() => {});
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
