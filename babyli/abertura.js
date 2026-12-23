/* BabyLi: abertura do app. Ela engatinha até a bola, senta, dá risada e o nome aparece letra por letra, com notas de caixinha de música e estrelas.
   - Uma vez a cada abertura. Tocar durante a animação pula. Tocar no logo do topo mostra de novo.
   - O celular só deixa tocar som depois de um toque: nesse caso ela espera ("Toque em mim") e, sem toque, segue muda.
   - O botão de som fica salvo em babyli:som ("nao" = sem som).
   Risada: "Baby Giggle", iccleste (freesound 260825, CC0). Música do nome: tools/gerar_magia.py. */
(function () {
  var M = window.ABERTURA_MIDIA || { engatinha: "img/abertura-engatinha.webp", sentada: "img/abertura-sentada.webp", riso: "img/abertura-riso.webp", risada: "som/risada.mp3", magia: "som/magia.mp3" };
  var NOME = "BabyLi", FIM = 7900, CSS = '' +
    '#abertura{position:fixed;inset:0;z-index:100;display:grid;place-items:center;overflow:hidden;background:#f3edfc;cursor:pointer;opacity:1;transition:opacity .4s;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}' +
    '#abertura.sai{opacity:0;pointer-events:none}' +
    '#abertura .palco{position:relative;width:min(78vw,320px);height:min(62vh,440px)}' +
    '#abertura .palco>*{position:absolute}' +
    '#abertura .engatinha{height:71%;aspect-ratio:346/407;left:50%;bottom:58px;margin-left:-44%;opacity:0;background:url("' + M.engatinha + '") 0 0/1200% 100% no-repeat}' +
    '#abertura .sentada{height:74%;left:50%;bottom:72px;margin-left:-33%;transform-origin:50% 100%;opacity:0}' +
    '#abertura .chao{left:6%;right:6%;bottom:60px;height:24px;border-radius:50%;background:#dccdf5}' +
    '#abertura .bola{left:88%;bottom:76px;width:44px;height:44px;border-radius:50%;background:#a57be0;box-shadow:inset 0 0 0 8px #a57be0,inset 0 0 0 14px #fff}' +
    '#abertura .rosto{left:50%;top:4%;width:min(64vw,260px);aspect-ratio:1;margin-left:calc(min(64vw,260px)/-2);border-radius:50%;box-shadow:0 0 0 8px #fff,0 0 0 14px #cdb7f0;transform:scale(0);background:#fff url("' + M.riso + '") 100% 0/400% 100% no-repeat}' +
    '#abertura .nome{left:-20%;right:-20%;bottom:0;text-align:center;font-family:var(--display,system-ui),system-ui,sans-serif;font-weight:700;font-size:clamp(3rem,16vw,4.4rem);line-height:1.1;color:#4f2388;letter-spacing:-.01em}' +
    '#abertura .nome span{display:inline-block;opacity:0}' +
    '#abertura .cor{left:50%;top:36%;width:26px;height:26px;opacity:0;color:#a57be0}' +
    '#abertura .estrela{width:24px;height:24px;opacity:0;color:#8a55d6;left:var(--x);bottom:var(--y)}#abertura.toca .estrela{animation:abBrilha .9s ease-out both;animation-delay:calc(5.6s + var(--i)*130ms)}' +
    '#abertura button{font:700 1.05rem/1.2 var(--body,system-ui),system-ui,sans-serif;color:#4f2388;background:#fff;border:0;border-radius:999px;min-height:48px;padding:0 20px;cursor:pointer;box-shadow:0 2px 10px rgba(79,35,136,.16)}' +
    '#abertura button:focus-visible{outline:3px solid #4f2388;outline-offset:3px}' +
    '#abertura .som{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;display:flex;align-items:center;gap:8px;font-size:.95rem}' +
    '#abertura .som svg{width:22px;height:22px}' +
    '#abertura .toque{left:50%;bottom:-6px;transform:translateX(-50%);white-space:nowrap;background:#6b36b0;color:#fff;display:none}' +
    '#abertura.espera .toque{display:block}#abertura.espera .sentada{opacity:1;animation:abRespira 1.6s ease-in-out infinite}' +
    '#abertura.toca .engatinha{animation:abQuadros .55s steps(12) 5,abAnda 2.75s linear both}' +
    '#abertura.toca .sentada{animation:abSenta 1.35s 2.7s both}' +
    '#abertura.toca .chao{animation:abSome .25s 3.95s both}' +
    '#abertura.toca .bola{animation:abBola 1.45s 2.6s both}' +
    '#abertura.toca .rosto{animation:abRosto .5s 3.95s cubic-bezier(.3,1.5,.5,1) both,abRi .22s 3.95s steps(4) 8 alternate both,abBalanca .55s 4.45s ease-in-out 4}' +
    '#abertura.toca .cor{animation:abCor .6s 4.2s ease-out both}' +
    '#abertura.toca .nome span{animation:abLetra .5s cubic-bezier(.3,1.6,.5,1) both;animation-delay:calc(5.45s + var(--i)*130ms)}' +
    '#abertura.parada .rosto{transform:none}#abertura.parada .nome span{opacity:1}#abertura.parada .chao,#abertura.parada .bola{opacity:0}' +
    '@keyframes abQuadros{from{background-position:0 0}to{background-position:109.0909% 0}}' +
    '@keyframes abAnda{0%{opacity:1;transform:translateX(-121.5%)}99%{opacity:1}100%{opacity:0;transform:none}}' +
    '@keyframes abRespira{50%{transform:scale(1.015,1.03)}}' +
    '@keyframes abSenta{0%{opacity:0;transform:scale(1.06,.88)}6%{opacity:1}18%{transform:none}32%{transform:translateY(-16px) rotate(-3deg)}44%{transform:scale(1.03,.96)}58%{transform:translateY(-18px) rotate(3deg)}70%{transform:scale(1.03,.96)}82%{transform:translateY(-12px) rotate(-2deg)}94%{opacity:1;transform:none}100%{opacity:0;transform:scale(1.1)}}' +
    '@keyframes abBola{0%{transform:none}22%{transform:translate(-2px,-78px) rotate(-120deg)}42%{transform:rotate(-220deg)}62%{transform:translate(2px,-60px) rotate(-320deg)}82%{opacity:1;transform:rotate(-400deg)}100%{opacity:0;transform:translateX(70px) rotate(-250deg)}}' +
    '@keyframes abSome{to{opacity:0}}' +
    '@keyframes abRosto{from{transform:scale(0)}to{transform:scale(1)}}' +
    '@keyframes abRi{from{background-position:0 0}to{background-position:133.3333% 0}}' +
    '@keyframes abBalanca{0%,100%{transform:none}30%{transform:rotate(-3deg) scale(1.03)}70%{transform:rotate(3deg) scale(1.03)}}' +
    '@keyframes abLetra{0%{opacity:0;transform:translateY(34px) scale(.4) rotate(-14deg)}55%{opacity:1;transform:translateY(-14px) scale(1.18) rotate(6deg)}100%{opacity:1;transform:none}}' +
    '@keyframes abBrilha{0%{opacity:0;transform:scale(0) rotate(-40deg)}45%{opacity:1;transform:scale(1.15) rotate(10deg)}100%{opacity:0;transform:scale(.3) rotate(60deg)}}' +
    '@keyframes abCor{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:1;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.15)}}';
  var COR = '<path d="M12 21C5 16 2 12.500 2 8.400A5.400 5.400 0 0 1 12 5.600A5.400 5.400 0 0 1 22 8.400C22 12.500 19 16 12 21z" fill="currentColor"/>';
  function guarda(onde, k, v) { try { if (v !== undefined) window[onde].setItem(k, v); return window[onde].getItem(k); } catch (e) { return null; } }
  function semSom() { return guarda("localStorage", "babyli:som") === "nao"; }
  function prazo(p, ms, padrao) { return Promise.race([p, new Promise(function (ok) { setTimeout(function () { ok(padrao); }, ms); })]).catch(function () { return padrao; }); }

  /* ---------- som ---------- */
  var ctx = null, faixas = {}, tocando = [];
  function carregarSom() {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ctx) { try { ctx = new AC(); } catch (e) { return; } }
    ["risada", "magia"].forEach(function (k) {
      if (faixas[k] || !M[k]) return;
      var u = M[k], bytes;
      if (u.indexOf("data:") === 0) { var b = atob(u.split(",")[1]), v = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) v[i] = b.charCodeAt(i); bytes = Promise.resolve(v.buffer); }
      else bytes = fetch(u).then(function (r) { if (!r.ok) throw new Error(u); return r.arrayBuffer(); });
      faixas[k] = bytes.then(function (a) { return new Promise(function (ok, erro) { ctx.decodeAudioData(a, ok, erro); }); }).catch(function () { faixas[k] = null; return null; });
    });
  }
  function tocar(k, em, inicio) {
    if (!ctx || !faixas[k]) return;
    faixas[k].then(function (buf) {
      if (!buf || semSom() || ctx.state !== "running" || !document.querySelector("#abertura.toca,#abertura.parada")) return;
      var s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination);
      s.start(Math.max(ctx.currentTime, inicio + em / 1000)); tocando.push(s);
    });
  }
  function calar() { tocando.forEach(function (s) { try { s.stop(); } catch (e) {} }); tocando = []; }

  function abrir() {
    if (document.getElementById("abertura")) return;
    if (!document.getElementById("aberturaCss")) { var st = document.createElement("style"); st.id = "aberturaCss"; st.textContent = CSS; document.head.appendChild(st); }
    var calmo = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches, el = document.createElement("div"), t = [], fase = "carrega";
    el.id = "abertura"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Abertura do BabyLi. Toque para entrar");
    el.innerHTML = '<div class="palco"><span class="chao"></span><span class="engatinha"></span><img class="sentada" alt="" draggable="false" src="' + M.sentada + '"><span class="bola"></span>' +
      [[-148, -148], [150, -140], [-146, 150], [150, 142], [-58, -212], [62, -206]].map(function (c) { return '<svg class="cor" viewBox="0 0 24 24" aria-hidden="true" style="--x:' + c[0] + 'px;--y:' + c[1] + 'px">' + COR + '</svg>'; }).join("") +
      '<span class="rosto"></span><span class="nome" aria-hidden="true">' + NOME.split("").map(function (l, i) { return '<span style="--i:' + i + '">' + l + '</span>'; }).join("") + '</span>' +
      [[-6, 74], [18, -20], [38, 88], [62, -24], [82, 84], [100, -4], [104, 62], [-10, 6], [50, 96]].map(function (e, i) { return '<svg class="estrela" viewBox="0 0 24 24" aria-hidden="true" style="--x:' + e[0] + '%;--y:' + e[1] + 'px;--i:' + i + '"><path d="M12 1c1 6.500 4 9.500 11 11-7 1.500-10 4.500-11 11-1-6.500-4-9.500-11-11 7-1.500 10-4.500 11-11z" fill="currentColor"/></svg>'; }).join("") +
      '<button type="button" class="toque">Toque em mim</button></div><button type="button" class="som"></button>';
    var bs = el.querySelector(".som");
    function pintaSom() {
      var m = semSom(); bs.setAttribute("aria-pressed", String(!m));
      bs.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500h3.500L12 5.500v13L7.500 14.500H4z"/>' + (m ? '<path d="M16 9.500l5 5M21 9.500l-5 5"/>' : '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400"/>') + '</svg>' + (m ? "Sem som" : "Com som");
    }
    function limpa() { t.forEach(clearTimeout); t = []; }
    function sair() { if (fase === "fim") return; fase = "fim"; limpa(); calar(); guarda("sessionStorage", "babyli:abertura", "1"); document.removeEventListener("keydown", tecla); el.classList.add("sai"); setTimeout(function () { el.remove(); }, 450); }
    function tecla(e) { if (e.key === "Escape") { e.stopPropagation(); sair(); } }
    function comecar() {
      if (fase === "fim" || fase === "toca") return; fase = "toca"; limpa();
      el.classList.remove("espera"); el.classList.add(calmo ? "parada" : "toca");
      var ini = ctx ? ctx.currentTime : 0;
      tocar("risada", calmo ? 100 : 2950, ini); tocar("magia", calmo ? 2650 : 5450, ini);
      t.push(setTimeout(sair, calmo ? 4300 : FIM));
    }
    function destravar() { return ctx ? prazo(Promise.resolve(ctx.resume()).then(function () { return ctx.state === "running"; }), 300, ctx.state === "running") : Promise.resolve(false); }
    bs.addEventListener("click", function (e) {
      e.stopPropagation(); guarda("localStorage", "babyli:som", semSom() ? "sim" : "nao"); pintaSom();
      if (semSom()) { calar(); if (fase === "espera") comecar(); } else { carregarSom(); destravar(); }
    });
    el.addEventListener("click", function (e) {
      e.stopPropagation();
      if (fase === "espera") { fase = "pronta"; destravar().then(comecar); } else if (fase === "toca") sair();
    });
    pintaSom(); document.addEventListener("keydown", tecla); document.documentElement.appendChild(el);
    if (!semSom()) carregarSom();
    // espera as imagens (no máximo 3 s) para a animação não começar vazia
    var fotos = [M.engatinha, M.sentada, M.riso].map(function (u) { var i = new Image(); i.src = u; return i.decode ? i.decode() : Promise.resolve(); });
    prazo(Promise.all(fotos).then(function () { return true; }), 3000, false).then(function (ok) {
      if (fase === "fim") return;
      if (!ok) return sair();
      if (semSom() || !ctx) return comecar();
      destravar().then(function (livre) {
        if (fase === "fim") return;
        if (livre) return comecar();
        fase = "espera"; el.classList.add("espera"); t.push(setTimeout(comecar, 6000));
      });
    });
  }
  if (!guarda("sessionStorage", "babyli:abertura")) abrir();
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".brand")) abrir(); });
})();
