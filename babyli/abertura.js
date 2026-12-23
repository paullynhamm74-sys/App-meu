/* BabyLi: abertura do app. Ela brinca, sorri e o nome aparece embaixo.
   Aparece uma vez a cada abertura; tocar na tela pula; tocar no logo do topo mostra de novo. */
(function () {
  var IMG = window.ABERTURA_IMG || { sentada: "img/abertura-sentada.webp", engatinha: "img/abertura-engatinha.webp", seria: "img/abertura-seria.webp", feliz: "img/abertura-feliz.webp" };
  var NOME = "BabyLi", CSS = '' +
    '#abertura{position:fixed;inset:0;z-index:100;display:grid;place-items:center;overflow:hidden;background:#f3edfc;border:0;width:100%;padding:0;cursor:pointer;opacity:1;transition:opacity .4s;-webkit-tap-highlight-color:transparent}' +
    '#abertura.sai{opacity:0;pointer-events:none}' +
    '#abertura .palco{position:relative;width:min(78vw,320px);height:min(62vh,440px)}' +
    '#abertura img{position:absolute;display:block;opacity:0;-webkit-user-drag:none}' +
    '#abertura .corpo{left:50%;bottom:72px;transform-origin:50% 100%}' +
    '#abertura .sentada{height:74%;margin-left:-33%}#abertura .engatinha{height:64%;margin-left:-31%}' +
    '#abertura .chao{position:absolute;left:12%;right:12%;bottom:58px;height:22px;border-radius:50%;background:#dccdf5;opacity:0}' +
    '#abertura .bola{position:absolute;left:84%;bottom:74px;width:44px;height:44px;border-radius:50%;background:#a57be0;box-shadow:inset 0 0 0 8px #a57be0,inset 0 0 0 14px #fff;opacity:0}' +
    '#abertura .rosto{position:absolute;left:50%;top:4%;width:min(64vw,260px);aspect-ratio:1;margin-left:calc(min(64vw,260px)/-2);border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 8px #fff,0 0 0 14px #cdb7f0;transform:scale(0)}' +
    '#abertura .rosto img{inset:0;width:100%;height:100%;object-fit:cover}' +
    '#abertura .nome{position:absolute;left:-20%;right:-20%;bottom:0;margin:0;text-align:center;font-family:var(--display,system-ui),system-ui,sans-serif;font-weight:700;font-size:clamp(3rem,16vw,4.4rem);line-height:1.1;color:#4f2388;letter-spacing:-.01em}' +
    '#abertura .nome span{display:inline-block;opacity:0}' +
    '#abertura .cor{position:absolute;left:50%;top:36%;width:26px;height:26px;opacity:0;color:#a57be0}' +
    '#abertura.toca .chao{animation:abChao 2.3s both}' +
    '#abertura.toca .engatinha{animation:abEngatinha 1.3s both}' +
    '#abertura.toca .sentada{animation:abSenta 1.15s 1.2s both}' +
    '#abertura.toca .bola{animation:abBola 2.35s both}' +
    '#abertura.toca .rosto{animation:abRosto .55s 2.3s cubic-bezier(.3,1.5,.5,1) both,abRi .5s 3.05s ease-in-out 2}' +
    '#abertura.toca .seria{opacity:1}#abertura.toca .feliz{animation:abVer .28s 2.95s both}' +
    '#abertura.toca .nome span{animation:abLetra .5s cubic-bezier(.3,1.6,.5,1) both;animation-delay:calc(3s + var(--i)*70ms)}' +
    '#abertura.toca .cor{animation:abCor .6s 2.95s ease-out both}' +
    '#abertura.parada .seria{opacity:0}#abertura.parada .rosto{transform:none}#abertura.parada .feliz,#abertura.parada .nome span{opacity:1}' +
    '@keyframes abVer{to{opacity:1}}' +
    '@keyframes abChao{0%{opacity:0}12%,88%{opacity:1}100%{opacity:0}}' +
    '@keyframes abEngatinha{0%{opacity:1;transform:translateX(-120%)}20%{transform:translate(-88%,-7px) rotate(-3deg)}40%{transform:translate(-58%,0) rotate(2deg)}60%{transform:translate(-28%,-7px) rotate(-3deg)}80%{opacity:1;transform:none}92%{opacity:1;transform:scale(1.03,.95)}100%{opacity:0;transform:scale(1,1.04)}}' +
    '@keyframes abSenta{0%{opacity:0;transform:scale(1.05,.92)}10%{opacity:1}28%{transform:translateY(-20px) rotate(-3deg)}44%{transform:scale(1.03,.96)}64%{transform:translateY(-22px) rotate(3deg)}82%{opacity:1;transform:scale(1.03,.96)}100%{opacity:0;transform:none}}' +
    '@keyframes abBola{0%{opacity:0;transform:none}8%{opacity:1}50%{transform:none}58%{transform:translate(-4px,-60px) rotate(-90deg)}68%{transform:rotate(-160deg)}80%{transform:translate(4px,-90px) rotate(-260deg)}90%{opacity:1;transform:rotate(-330deg)}100%{opacity:0;transform:rotate(-360deg)}}' +
    '@keyframes abRosto{from{transform:scale(0)}to{transform:scale(1)}}' +
    '@keyframes abRi{0%,100%{transform:rotate(0)}30%{transform:rotate(-4deg) scale(1.03)}70%{transform:rotate(4deg) scale(1.03)}}' +
    '@keyframes abLetra{from{opacity:0;transform:translateY(26px) scale(.7)}to{opacity:1;transform:none}}' +
    '@keyframes abCor{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1}100%{opacity:1;transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(1.15)}}';
  var COR = '<path d="M12 21C5 16 2 12.5 2 8.4A5.4 5.4 0 0 1 12 5.600 5.400 5.400 0 0 1 22 8.400C22 12.500 19 16 12 21z" fill="currentColor"/>';
  function visto(v) { try { if (v) sessionStorage.setItem("babyli:abertura", "1"); return sessionStorage.getItem("babyli:abertura"); } catch (e) { return null; } }

  function abrir() {
    if (document.getElementById("abertura")) return;
    if (!document.getElementById("aberturaCss")) { var st = document.createElement("style"); st.id = "aberturaCss"; st.textContent = CSS; document.head.appendChild(st); }
    var calmo = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var el = document.createElement("button"), t = [], fim = false;
    el.type = "button"; el.id = "abertura"; el.setAttribute("aria-label", "BabyLi. Toque para entrar");
    el.innerHTML = '<span class="palco"><span class="chao"></span><img class="corpo engatinha" alt="" src="' + IMG.engatinha + '"><img class="corpo sentada" alt="" src="' + IMG.sentada + '"><span class="bola"></span>' +
      [[-148, -148], [150, -140], [-146, 150], [150, 142], [-58, -212], [62, -206]].map(function (c) { return '<svg class="cor" viewBox="0 0 24 24" style="--x:' + c[0] + 'px;--y:' + c[1] + 'px">' + COR + '</svg>'; }).join("") +
      '<span class="rosto"><img class="seria" alt="" src="' + IMG.seria + '"><img class="feliz" alt="" src="' + IMG.feliz + '"></span>' +
      '<span class="nome">' + NOME.split("").map(function (l, i) { return '<span style="--i:' + i + '">' + l + '</span>'; }).join("") + '</span></span>';
    function sair() { if (fim) return; fim = true; t.forEach(clearTimeout); visto(1); el.classList.add("sai"); setTimeout(function () { el.remove(); }, 450); }
    el.addEventListener("click", function (e) { e.stopPropagation(); sair(); });
    document.documentElement.appendChild(el);
    // espera as imagens (no máximo 2 s) para a animação não começar vazia
    var fotos = [].map.call(el.querySelectorAll("img"), function (i) { return i.decode ? i.decode() : Promise.resolve(); });
    Promise.race([Promise.all(fotos).then(function () { return true; }), new Promise(function (ok) { setTimeout(function () { ok(false); }, 2000); })])
      .catch(function () { return false; })
      .then(function (ok) {
        if (fim) return;
        if (!ok) return sair();
        el.classList.add(calmo ? "parada" : "toca");
        t.push(setTimeout(sair, calmo ? 1600 : 4900));
      });
  }
  if (!visto()) abrir();
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".brand")) abrir(); });
})();
