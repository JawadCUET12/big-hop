// Hopsnap moved to hopsnapgame.com. This replaces the old offline copy: it clears it, removes itself,
// and reloads open pages so they reach the moving page, which sends the save to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
