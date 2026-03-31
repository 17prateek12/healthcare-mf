self.addEventListener("install", () => {
  console.log("✅ SW INSTALL");
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("✅ SW ACTIVATE");
  event.waitUntil(self.clients.claim());
});