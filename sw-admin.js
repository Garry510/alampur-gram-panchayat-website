const ADMIN_CACHE = "alampur-gp-admin-v1";
const SHELL_ASSETS = [
  "/admin.html",
  "/styles.css",
  "/admin.js",
  "/supabase-config.js",
  "/admin-manifest.webmanifest",
  "/images/Logo_Panchayat.jpg",
  "/images/admin-icon-192.png",
  "/images/admin-icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(ADMIN_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== ADMIN_CACHE)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Never intercept Supabase or external API calls so live auth and data stay fresh
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-first for same-origin admin assets with cache fallback when offline
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(ADMIN_CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (cached) return cached;
          if (request.mode === "navigate") {
            return caches.match("/admin.html");
          }
          return Response.error();
        })
      )
  );
});
