// BabyLi Papinha: funciona offline depois da primeira abertura
var CACHE = "babyli-v31";
var FILES = ["./", "./index.html", "./manifest.webmanifest", "./receitas.js", "./ilustra.js", "./video.js", "./saude.js", "./imagens.js", "./abertura.js", "./desenhos.js", "./pastas.js", "./pratos.js", "./sono.js", "./gravidez.js", "./familia.js", "./brinqfotos.js", "./brinqdesenhos.js", "./brinquedos.js", "./gravidapode.js", "./enxoval.js", "./ultrassom.js",
  "./img/abertura-engatinha.webp", "./img/abertura-sentada.webp", "./img/abertura-riso.webp", "./som/risada.mp3", "./som/magia.mp3",
  "./icons/babyli-192.png", "./icons/babyli-512.png", "./icons/babyli-mascara-512.png", "./icons/babyli-apple.png"];
var FOTOS = ["./img/brinq/ambar.webp", "./img/brinq/argolas.webp", "./img/brinq/balao.webp", "./img/brinq/baldinho.webp", "./img/brinq/bambole.webp", "./img/brinq/bicicleta.webp", "./img/brinq/blocos.webp", "./img/brinq/boia.webp", "./img/brinq/bola.webp", "./img/brinq/boneca.webp", "./img/brinq/carrinho.webp", "./img/brinq/chocalho.webp", "./img/brinq/ciencia.webp", "./img/brinq/copos.webp", "./img/brinq/corda.webp", "./img/brinq/duplo.webp", "./img/brinq/empurrar.webp", "./img/brinq/encaixe.webp", "./img/brinq/equilibrio.webp", "./img/brinq/fantoche.webp", "./img/brinq/gel.webp", "./img/brinq/giz.webp", "./img/brinq/gude.webp", "./img/brinq/imas.webp", "./img/brinq/labirinto.webp", "./img/brinq/lapis.webp", "./img/brinq/laser.webp", "./img/brinq/lego.webp", "./img/brinq/livrocartao.webp", "./img/brinq/massinha.webp", "./img/brinq/memoria.webp", "./img/brinq/panelinhas.webp", "./img/brinq/patinete.webp", "./img/brinq/pilha.webp", "./img/brinq/pinos.webp", "./img/brinq/quebracabeca.webp", "./img/brinq/slime.webp", "./img/brinq/tabuleiro.webp", "./img/brinq/tangram.webp", "./img/brinq/tinta.webp", "./img/brinq/trampolim.webp", "./img/brinq/triciclo.webp", "./img/brinq/xilofone.webp"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES.concat(FOTOS).map(function (f) { return new Request(f, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("babyli-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin === location.origin && e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(function (r) {
      var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
    }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match("./index.html"); }); }));
    return;
  }
  e.respondWith(caches.match(e.request).then(function (hit) {
    var net = fetch(e.request).then(function (r) {
      if (r && (r.ok || r.type === "opaque")) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); }
      return r;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
