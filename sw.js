// Recibe las notificaciones, aunque la app esté cerrada
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.titulo || 'Tareas del hogar',
    { body: d.texto || 'Abre la app para ver qué hay de nuevo.', icon: 'icono-192.png', lang: 'es' }));
});

// Al tocarla se abre la app. Si ya estaba abierta, se actualiza
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(abiertas => {
    if (!abiertas.length) return self.clients.openWindow('./');
    abiertas[0].postMessage('actualizar');
    return abiertas[0].focus();
  }));
});
