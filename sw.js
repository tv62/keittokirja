// Kasvit: push-ilmoitukset ja Kasvit-kuvakkeen numero (ks. KASVIT.md, Muistutukset).
// Ei fetch-käsittelijää: sivut ladataan aina verkosta kuten ennenkin, eikä mitään tallenneta välimuistiin.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// Viesti palvelimelta: { title, body, tag, url, badge }. badge: luku = numero kuvakkeeseen, null = tyhjennä, puuttuu = ennallaan.
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: "Kasvit", body: e.data ? e.data.text() : "" }; }
  const jobs = [self.registration.showNotification(d.title || "Kasvit", {
    body: d.body || "", tag: d.tag || "kasvit", icon: "kasvit-192.png", data: { url: d.url || "kasvit.html#/" },
  })];
  const nav = self.navigator;
  if ("badge" in d && nav && "setAppBadge" in nav) jobs.push(d.badge > 0 ? nav.setAppBadge(d.badge) : nav.clearAppBadge());
  e.waitUntil(Promise.all(jobs).catch(() => {}));
});

// Napautus: avoin Kasvit-ikkuna esiin ja oikeaan näkymään (sivu reitittää itse), muuten uusi ikkuna
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || "kasvit.html#/", self.registration.scope).href;
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const w = wins.find((c) => new URL(c.url).pathname.endsWith("/kasvit.html"));
    if (w) { await w.focus(); w.postMessage({ go: new URL(url).hash || "#/" }); return; }
    return self.clients.openWindow(url);
  })());
});
