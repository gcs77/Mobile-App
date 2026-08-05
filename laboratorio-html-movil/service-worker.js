const CACHE = "unaula-web-movil-v1";
const RECURSOS = [
  "./",
  "./index.html",
  "./css/estilos.css",
  "./js/app.js",
  "./imagenes/web-movil-480.jpg",
  "./imagenes/web-movil-960.jpg",
  "./ejemplos/01-semantica.html",
  "./ejemplos/02-mobile-first.html",
  "./ejemplos/03-medidas-fluidas.html",
  "./ejemplos/04-imagenes-responsive.html",
  "./ejemplos/05-formularios.html",
  "./ejemplos/06-accesibilidad.html",
  "./ejemplos/07-almacenamiento.html",
  "./ejemplos/08-geolocalizacion.html",
  "./ejemplos/09-pwa.html",
  "./ejemplos/10-reto-cartelera.html"
];

self.addEventListener("install", (evento) => {
  evento.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(RECURSOS)));
  self.skipWaiting();
});

self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((claves) =>
      Promise.all(claves.filter((clave) => clave !== CACHE).map((clave) => caches.delete(clave)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  evento.respondWith(
    caches.match(evento.request).then((guardado) =>
      guardado || fetch(evento.request).catch(() => caches.match("./index.html"))
    )
  );
});
