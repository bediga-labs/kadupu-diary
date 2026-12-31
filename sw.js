// This app moved to /roju-balam/. Remove the old offline copy and send open pages to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kadupu-')) await caches.delete(k);
  await self.clients.claim();
  const open = await self.clients.matchAll({ type: 'window' });
  await self.registration.unregister();
  for (const c of open) c.navigate('https://bediga-labs.github.io/roju-balam/').catch(() => {});
})()));
