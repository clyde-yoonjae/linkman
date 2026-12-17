const cacheName = "linkman-preview-v8";
const shell = [
  "./",
  "./index.html",
  "./style.css",
  "./form.css",
  "./app.js",
  "./privacy.html",
  "./app.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/museum.jpg",
  "./assets/prints.jpg",
  "./assets/cafe.jpg",
  "./assets/coast.jpg",
  "./assets/b1-retro.jpg",
  "./assets/mx-keys-mini.jpg",
];
const assetUrls = new Set(
  shell.map((path) => new URL(path, self.registration.scope).href),
);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(shell))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    Promise.all([
      caches.delete("linkman-preview-v1"),
      caches.delete("linkman-preview-v2"),
      caches.delete("linkman-preview-v3"),
      caches.delete("linkman-preview-v4"),
      caches.delete("linkman-preview-v5"),
      caches.delete("linkman-preview-v6"),
      self.clients.claim(),
    ]),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const root = new URL("./", self.registration.scope);
  if (
    request.method === "POST" &&
    url.pathname === new URL("receive-share", root).pathname
  ) {
    event.respondWith(
      (async () => {
        const parts = await request.formData();
        const share = new URLSearchParams();
        for (const key of ["url", "text", "title"]) {
          const value = parts.get(key);
          if (typeof value === "string") share.set(key, value);
        }
        root.hash = share.toString();
        return Response.redirect(root.href, 303);
      })(),
    );
    return;
  }
  if (request.method !== "GET") return;
  const navigate =
    request.mode === "navigate" && url.pathname === root.pathname;
  if (!navigate && !assetUrls.has(url.href)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const key = navigate ? root.href : request;
      try {
        const response = await fetch(request);
        if (response.ok && !url.search) await cache.put(key, response.clone());
        return response;
      } catch {
        return (await cache.match(key)) || Response.error();
      }
    })(),
  );
});
