// Opens the app with no signal after one visit, and never mixes files from two versions.
// Each version is saved whole under its own name, app-<version>, and replaces the last one only
// when complete. App files only: never /api, so never her answers.
const POINTER = '/current-version';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => event.waitUntil((async () => {
  await caches.delete('app-files'); // The first design, which could mix versions.
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return;
  event.respondWith(answer(event, url.pathname));
});

// A saved page gets all its files from the saved set. Any other page gets all of them from the network.
async function answer(event, path) {
  const saved = await savedSet();
  if (saved) {
    let page = path;
    if (event.request.mode !== 'navigate') {
      const client = await self.clients.get(event.clientId);
      page = client && new URL(client.url).pathname;
    }
    const file = page && await saved.match(page) && await saved.match(path);
    if (file) return file;
  }
  return fetch(event.request);
}

async function savedName() {
  const pointer = await (await caches.open('app-pointer')).match(POINTER);
  return pointer ? pointer.text() : null;
}

async function savedSet() {
  const name = await savedName();
  return name ? caches.open(name) : null;
}

// Each page sends { page, sounds } once it has loaded. One update runs at a time.
let updating = Promise.resolve();
self.addEventListener('message', event => {
  updating = updating.then(() => update(event)).catch(() => {}); // Any doubt: keep the set we have.
  event.waitUntil(updating);
});

async function update(event) {
  const { page, sounds } = event.data;
  const oldName = await savedName();
  const old = oldName && await caches.open(oldName);
  const version = await liveVersion();
  const name = 'app-' + version;
  const pages = new Set(['/', page]);
  const wanted = new Set(sounds);
  if (old) {
    for (const path of (await old.keys()).map(pathOf)) {
      if (/(\/|\.html)$/.test(path)) pages.add(path);
      if (path.endsWith('.mp3')) wanted.add(path);
    }
  }

  if (name !== oldName || !await old.match(page)) {
    const files = await collect(pages);
    if (await liveVersion() !== version) return; // A new version went live while we were reading.
    const set = await caches.open(name);
    await Promise.all([...files].map(([path, response]) => set.put(path, response)));
    await (await caches.open('app-pointer')).put(POINTER, new Response(name));
    if (oldName && oldName !== name) {
      await caches.delete(oldName);
      event.source.postMessage('new-version');
    }
  }

  // Pictures and recordings last and one at a time, so they don't hold up her own use on 2G.
  const set = await caches.open(name);
  for (const path of await picturesIn(set)) wanted.add(path);
  for (const path of wanted) {
    if (!await set.match(path)) await set.add(path);
  }
}

const pathOf = request => new URL(request.url).pathname;

async function liveVersion() {
  const response = await fetch('/api/voice/version', { cache: 'no-store' });
  const version = response.ok && (await response.json()).version;
  if (!version) throw new Error('no version'); // On a laptop: always use the network, save nothing.
  return version;
}

// Picture files named in the saved code by their full path, such as '/pictures/bleeding.webp'.
async function picturesIn(set) {
  const found = [];
  for (const request of await set.keys()) {
    if (!/(\/|\.html|\.js)$/.test(pathOf(request))) continue;
    const words = await (await set.match(request)).text();
    for (const match of words.matchAll(/['"(](\/[\w\/.-]+\.(?:webp|png|jpe?g|svg))['")]/g)) found.push(match[1]);
  }
  return found;
}

// Downloads the pages and every file they import. One missing file throws, so nothing is saved.
async function collect(pages) {
  const files = new Map();
  const visit = async path => {
    if (files.has(path)) return;
    files.set(path, null);
    const response = await fetch(path, { cache: 'no-cache' });
    if (response.status !== 200) throw new Error('missing ' + path);
    files.set(path, response.clone());
    if (!/(\/|\.html|\.js)$/.test(path)) return;
    const found = (await response.text()).matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|<script[^>]*\ssrc=)['"]([./][^'"]+)['"]/g);
    await Promise.all([...found].map(match => visit(new URL(match[1], location.origin + path).pathname)));
  };
  await Promise.all([...pages].map(visit));
  return files;
}
