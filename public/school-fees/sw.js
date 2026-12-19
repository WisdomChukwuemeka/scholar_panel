// Fevia web push service worker. Shows remote push notifications even
// when the Fevia tab or browser is closed. Payload comes from the
// school-fees Edge Function (Web Push with VAPID).
self.addEventListener("push", function (event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {
    data = { title: "Fevia", body: event.data ? event.data.text() : "" };
  }
  var title = data.title || "Fevia";
  var options = {
    body: data.body || "",
    icon: "/school-fees/assets/hero-school.jpg",
    badge: "/school-fees/assets/hero-school.jpg",
    tag: data.kind || "fevia",
    renotify: true,
    data: { view: data.view || "dashboard", url: "/school-fees/app.html" }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) ||
    "/school-fees/app.html";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(function (list) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].url.indexOf("/school-fees/app") !== -1 && "focus" in list[i]) {
            return list[i].focus();
          }
        }
        return clients.openWindow(url);
      })
  );
});

self.addEventListener("pushsubscriptionchange", function (event) {
  // The page re-registers the new subscription next time Fevia opens
  // and notifications are enabled.
  event.waitUntil(Promise.resolve());
});
