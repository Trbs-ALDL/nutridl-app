// Retira el «service worker» de la app antigua (nutriDL) para que el icono abra la página de rescate.
// Solo borra la copia de los ARCHIVOS de la app (caches). NUNCA toca tus datos (localStorage).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
})()));
