// Tombstone service worker. The EHR-Africa application moved to
// app.ehrafrica.com; this domain now serves the marketing site. Browsers that
// registered the app's offline worker fetch this file on their next update
// check; it clears the app's caches and unregisters itself.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.map((name) => caches.delete(name))))
      .then(() => self.registration.unregister())
  );
});
