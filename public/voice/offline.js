import { AUDIO } from '../content/listen.js';
import { audioPath } from './hear.js';

// Saves this page and every app file it has loaded, so the next visit works in airplane mode.
// The first visit loads its files before sw.js is running, so they are saved from here.
async function saveApp() {
  await navigator.serviceWorker.register('/sw.js');
  const files = performance.getEntriesByType('resource').map(entry => new URL(entry.name))
    .filter(url => url.origin === location.origin && !url.pathname.startsWith('/api/'))
    .map(url => url.pathname);
  const cache = await caches.open('app-files');
  await Promise.all([...new Set([location.pathname, ...files])].map(async path => {
    if (!await cache.match(path)) await cache.add(path);
  }));
}

// Then the recordings (about 150 KB), one at a time so they don't hold up her own use on 2G.
async function saveAudio() {
  const cache = await caches.open('app-files');
  for (const lang of Object.keys(AUDIO)) {
    for (const id of AUDIO[lang]) {
      const path = audioPath(id, lang);
      if (!await cache.match(path)) await cache.add(path);
    }
  }
}

if ('serviceWorker' in navigator) {
  const save = () => saveApp().then(saveAudio).catch(() => {}); // Offline is a bonus: a failure must not break the page.
  if (document.readyState === 'complete') save();
  else window.addEventListener('load', save);
}
