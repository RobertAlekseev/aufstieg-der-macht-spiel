// Keeps the game itself offline-ready. Saves to GitHub and Google Drive go
// straight to the network and are never cached.
const CACHE = "aufstieg-0.14.0";
const FILES = [
  "./", "index.html", "style.css", "config.js", "manifest.webmanifest", "icon.svg", "datenschutz.html",
  "src/ui/app.js", "src/core/game.js", "src/core/rng.js", "src/data/stages.js", "src/data/events.js", "src/data/rivals.js", "src/data/press.js", "src/data/achievements.js", "src/data/staff.js", "src/data/coalition.js", "src/data/ressorts.js", "src/data/aftermath.js", "src/data/origins.js", "src/data/mentors.js", "src/data/crisis.js", "src/data/favors.js", "src/data/protege.js", "src/data/endowments.js",
  "src/save/format.js", "src/save/local.js", "src/save/folder.js", "src/save/github.js", "src/save/gdrive.js",
];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== location.origin) return;
  event.respondWith(fetch(event.request).then((response) => {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(event.request)));
});
