// Lets the page open with no signal after one visit. Keeps app files only: never /api, so never her answers.
const CACHE = 'app-files';
const SLOW_MS = 5000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  event.respondWith(answer(event));
});

// The newest file if the network answers in time, otherwise the saved one.
async function answer(event) {
  const cache = await caches.open(CACHE);
  const key = new URL(event.request.url).pathname;
  const fresh = fetch(event.request).then(async response => {
    if (response.status === 200) await cache.put(key, response.clone());
    return response;
  });
  event.waitUntil(fresh.catch(() => {}));
  const saved = await cache.match(key);
  if (!saved) return fresh;
  const slow = new Promise(resolve => setTimeout(resolve, SLOW_MS, saved));
  return Promise.race([fresh.catch(() => saved), slow]);
}
