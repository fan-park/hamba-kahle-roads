// Hamba Kahle Roads service worker: keeps the page shell available offline.
// Live data (reports, briefings, map tiles) always comes from the network.
const CACHE = "hkr-shell-v37";
const SHELL = ["./", "index.html", "styles.css", "road.css", "app.js", "config.js", "routes.js", "guide-render.js", "about.html", "privacy.html", "terms.html", "page.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/logo-mark.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/")) return;
  // Network first so updates show straight away; fall back to the cached shell when offline.
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok && res.type === "basic") {
        // Only keep good copies; an error page must never replace the working offline version.
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }
      if (res.status >= 500) return caches.match(e.request).then(r => r || res);
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
