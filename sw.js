// ROOM 18 service worker: makes the app installable, opens offline, and receives alerts (OneSignal).
try { importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js"); } catch (e) { /* offline or blocked: the app still works */ }
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const mine = u.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(u.host);
  if (!mine && !font) return; // server calls go straight to the network
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open("room18-v1").then(k => k.put(e.request, c)); return r }).catch(() => caches.match(e.request)));
});
