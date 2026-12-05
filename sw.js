const CACHE_NAME = "wedding-card-dec2026-v22";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./hero-terrace.jpg",
  "./mehndi-card.jpg",
  "./barat-card.jpg",
  "./walima-card.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fast Network-First (2.5s timeout) with ignoreSearch offline fallback for installed PWA
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const networkWithTimeout = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), 2500);
    fetch(event.request)
      .then((res) => {
        clearTimeout(timer);
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });

  event.respondWith(
    networkWithTimeout.catch(() =>
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        if (event.request.mode === "navigate") {
          return caches.match("./index.html") || caches.match("./");
        }
        return Response.error();
      })
    )
  );
});
