// TGVM : garde l'application en cache (hors ligne) et isole Forge pour qu'elle utilise tous les cœurs.
const CACHE = "tgvm-site-3.18.0";
const CORE = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
// les sites séparés (vidéos, fichiers, jeu) partagent la même adresse : chacun n'efface que ses propres copies
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tgvm-site-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
function coi(r) {
  if (!r || r.status === 0) return r;
  const h = new Headers(r.headers); h.set("Cross-Origin-Opener-Policy", "same-origin"); h.set("Cross-Origin-Embedder-Policy", "credentialless");
  return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
}
self.addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET") return;
  const u = new URL(q.url); if (u.origin !== location.origin) return;
  // les vidéos, les applications et les dossiers zip passent tout droit : ni copie dans l'appareil, ni double téléchargement
  if (/\.(mp4|webm|apk|zip)$/i.test(u.pathname)) return;
  const forgeDoc = u.pathname.includes("/forge/") && (q.mode === "navigate" || q.destination === "document");
  e.respondWith((async () => {
    const hit = await caches.match(q, { ignoreSearch: true });
    // les pages et le code sont toujours revérifiés auprès du site : jamais une copie vieille de dix minutes
    const page = q.mode === "navigate" || /(\/|\.html|\.js|\.json)$/i.test(u.pathname);
    const net = (page ? fetch(q, { cache: "no-cache" }) : fetch(q)).then(r => { if (r && r.status === 200 && r.type === "basic") { const c = r.clone(); caches.open(CACHE).then(k => k.put(q, c)); } return r; }).catch(() => hit);
    // les pages s'ouvrent d'abord depuis Internet (toujours la dernière version), le cache sert hors ligne
    // toujours la dernière version quand il y a Internet ; le cache sert seulement hors ligne
    const r = (await net) || hit;
    if (!r) return Response.error();
    return forgeDoc ? coi(r) : r;
  })());
});
