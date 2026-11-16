/* Network-only app: this worker handles push, never caches requests or mutations. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data?.json() || {}; } catch { /* Show a safe generic notification. */ }
  const fresh = typeof data.expiresAt === "number" && data.expiresAt > Date.now();
  event.waitUntil(self.registration.showNotification(fresh && typeof data.title === "string" ? data.title.slice(0, 120) : "Há uma atualização no Chama", {
    body: fresh && typeof data.body === "string" ? data.body.slice(0, 240) : "Abra o app para consultar suas solicitações.",
    icon: new URL("icons/chama-192.png", self.registration.scope).href,
    badge: new URL("icons/chama-192.png", self.registration.scope).href,
    tag: typeof data.tag === "string" ? data.tag.slice(0, 150) : "chama-update",
    data: { contactId: data.contactId, participant: data.participant, sessionId: data.sessionId },
  }));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const url = new URL(self.registration.scope);
  if (typeof data.contactId === "string" && typeof data.sessionId === "string") {
    url.searchParams.set("contact", data.contactId);
    url.searchParams.set("operation", data.sessionId);
    if (typeof data.participant === "string") url.searchParams.set("participant", data.participant);
  }
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const existing = windows.find((client) => client.url.startsWith(self.registration.scope));
    if (existing) { await existing.navigate(url.href); return existing.focus(); }
    return self.clients.openWindow(url.href);
  })());
});
