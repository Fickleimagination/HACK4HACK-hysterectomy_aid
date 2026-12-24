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

if ('serviceWorker' in navigator) {
  const save = () => saveApp().catch(() => {}); // Offline is a bonus: a failure must not break the page.
  if (document.readyState === 'complete') save();
  else window.addEventListener('load', save);
}
