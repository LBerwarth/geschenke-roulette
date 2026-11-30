self.addEventListener('push', (event) => {
  const { title = 'Wichteln', body } = event.data?.json() ?? {}
  event.waitUntil(self.registration.showNotification(title, { body, icon: '/icon-192.png' }))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(self.clients.openWindow('/wichteln'))
})
