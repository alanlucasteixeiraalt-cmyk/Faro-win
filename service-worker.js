const CACHE_NAME = "farol-win-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    url.hostname === "127.0.0.1" ||
    url.hostname === "localhost"
  ) {
    return;
  }
});
