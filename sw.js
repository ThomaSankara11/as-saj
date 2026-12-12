/* As-Saj — mode hors ligne de l'interface.
   - Ne touche JAMAIS aux fichiers audio ni aux autres sites (sinon la lecture
     se bloque sur iPhone) : seules les pages du site lui-même passent ici.
     (Les sourates téléchargées sont gérées par la page elle-même, pas par ce fichier.)
   - « Réseau d'abord » : chaque mise à jour envoyée sur GitHub est prise
     dès que l'iPhone a du réseau ; la copie sert seulement sans connexion. */
const CACHE = "assaj-v19";
const KEEP = [CACHE, "assaj-audio", "assaj-amb"];   // « assaj-audio » = sourates téléchargées, « assaj-amb » = sons de fond : on ne les efface jamais
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => !KEEP.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // audio, polices, API : on laisse passer
  if (/\.(mp3|m4a|ogg|opus)$/i.test(url.pathname)) return;   // audio hébergé dans le site : jamais en cache
  if (req.headers.has("range")) return;              // requêtes partielles : jamais en cache
  e.respondWith(
    fetch(url.href, { cache: "no-cache", credentials: "same-origin" }).then(res => {   // no-cache : on redemande toujours la dernière version à GitHub, jamais la copie du navigateur
      if (res.ok && res.status === 200 && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("./index.html")))
  );
});
