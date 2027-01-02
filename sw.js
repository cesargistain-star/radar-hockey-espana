/* Radar · Observación — caché sin conexión de los archivos propios.
   Sube VERSION al publicar una versión nueva: fuerza la recarga en los móviles. */
const VERSION = "radar-v11-3";
const ARCHIVOS = ["./", "./index.html", "./foto.html", "./items.json", "./items_porteria.json", "./cuentas_campo.json", "./config.js",
                  "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png", "./apple-touch-icon.png",
                  "./fonts/redstick.otf", "./fonts/configblack.ttf", "./fonts/configtext.ttf", "./fonts/crest.png", "./fonts/crest_white.png"];

self.addEventListener("install", e=>{
  /* «reload»: cada archivo se pide al servidor, sin pasar por la caché del navegador.
     Sin esto, una versión nueva podía guardar copias de hasta diez minutos antes. */
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(ARCHIVOS.map(u=>new Request(u, {cache:"reload"})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener("fetch", e=>{
  const u = new URL(e.request.url);
  if(e.request.method!=="GET" || u.origin!==location.origin) return;  // Graph y CDN siempre en red
  e.respondWith(
    caches.match(e.request).then(hit=>{
      let pedido; try{ pedido = fetch(e.request, {cache:"no-cache"}); }catch(x){ pedido = fetch(e.request); }   // siempre se comprueba con el servidor
      const red = pedido.then(r=>{
        if(r && r.status===200) caches.open(VERSION).then(c=>c.put(e.request, r.clone()));
        return r;
      }).catch(()=>hit);
      return hit || red;
    })
  );
});
