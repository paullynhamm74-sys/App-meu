/* BabyLi: família. Vários filhos e gravidez no mesmo app. Cada um guarda os seus dados separados:
   o primeiro (id "1") usa as chaves antigas (babyli:perfil…); os outros usam babyli:c<id>:perfil… No álbum, a foto de outro filho tem a chave "c<id>|mes-3". */
var GLOBAIS = { tema: 1, favs: 1, filhos: 1, ativo: 1 };
function lerBruto(k, d) { try { var v = localStorage.getItem("babyli:" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
var ativo = String(lerBruto("ativo", "1")), filhos = lerBruto("filhos", null);
if (!filhos) { // quem já usava o app continua com tudo no lugar
  var temDados = false; try { for (var iF = 0; iF < localStorage.length; iF++) { var kF = localStorage.key(iF); if (/^babyli:/.test(kF) && !/^babyli:(tema|som|favs|filhos|ativo|foto:)/.test(kF)) temDados = true; } } catch (e) {}
  filhos = temDados ? ["1"] : [];
}
if (filhos.length && filhos.indexOf(ativo) < 0) ativo = filhos[0];
function prefixo(id) { id = id || ativo; return id === "1" ? "" : "c" + id + ":"; }
function prefAlb(id) { id = id || ativo; return id === "1" ? "" : "c" + id + "|"; }
function perfilDe(id) { return id === ativo ? perfil : lerBruto(prefixo(id) + "perfil", { nome: "", meses: 10, nasc: "" }); }
function mesesDe(p) { var n = p.nasc ? new Date(p.nasc + "T12:00:00") : null; return n && !isNaN(n) ? Math.max(0, mesesEntre(n, hoje12())) : p.meses || 0; }
function descFilho(p) { return p.gravida ? "Gravidez, " + semTxt(gest(p.dum)) : (p.sexo === "m" ? "Menino, " : p.sexo === "f" ? "Menina, " : "") + (mesesDe(p) ? idadeTxt(mesesDe(p)) : "menos de 1 mês"); }
function nomeFilho(p) { return p.nome || (p.gravida ? "Bebê a caminho" : p.sexo === "m" ? "Meu bebê" : "Minha bebê"); }
function rosto(p) { return '<span class="fcara">' + (p.gravida ? DES.fruta(SEMANAS[Math.min(41, Math.max(4, gest(p.dum).s))][0]) : p.nome ? esc(p.nome.charAt(0).toUpperCase()) : ic("i-baby")) + '</span>'; }
function abrirFilho(id, destino) {
  ativo = id; save("ativo", id);
  perfil = load("perfil", { nome: "", meses: 10, nasc: "" }); provou = load("provou", []); notas = load("notas", []); feito = load("feito", {});
  ["fase", "dia", "verMeses", "abertoA", "abertaF", "comoMes", "albumAno", "evDe", "evAte", "gSem", "apagar", "galb", "fgF", "famF", "enxF", "gCuid"].forEach(function (k) { ui[k] = null; }); ui.saudeAba = "guia"; ui.cuidAba = "tudo"; ui.albumAba = "meses";
  ALB = {}; albPronto = false; go(destino || "inicio"); albCarregar().then(function () { if (ativo === id && sheet.hidden && modal.hidden) keepRender(); }); checarFesta();
}
function faixaFilhos() {
  if (filhos.length < 2) return "";
  return '<div class="fam" role="group" aria-label="Escolher filho">' + filhos.map(function (id) { var p = perfilDe(id); return '<button class="famb" type="button" data-x="filho:' + id + '" aria-pressed="' + (id === ativo) + '">' + rosto(p) + '<span><b>' + esc(nomeFilho(p)) + '</b><small>' + (p.gravida ? gest(p.dum).s + " semanas" : idadeTxt(mesesDe(p))) + '</small></span></button>'; }).join("") + '</div>';
}
function listaFilhos() {
  return '<div class="flista">' + filhos.map(function (id) { var p = perfilDe(id); return '<div class="fitem' + (id === ativo ? ' atual' : '') + '"><button type="button" data-x="filho:' + id + '">' + rosto(p) + '<span><b>' + esc(nomeFilho(p)) + '</b><small>' + descFilho(p) + (id === ativo && filhos.length > 1 ? '. Aberto agora' : '') + '</small></span></button><button class="iconbtn" type="button" data-x="editar:' + id + '" aria-label="Editar ' + esc(nomeFilho(p)) + '">' + ic("i-edit") + '</button></div>'; }).join("") + '</div>' +
    '<div class="row2">' + xbtn("novo:filho", "Outro filho", "btn ghost", "i-plus") + xbtn("novo:gravidez", "Gravidez", "btn ghost", "i-plus") + '</div>';
}
function openFamilia() {
  modal.innerHTML = '<form class="card" id="famForm"><h2>Família</h2>' + listaFilhos() + '<div class="field"><span style="font-weight:700">Cores do app</span><div class="radios">' + [["claro", "Claro"], ["escuro", "Escuro"], ["auto", "Igual ao celular"]].map(function (x) { return '<label class="chip"><input type="radio" name="ptema" value="' + x[0] + '"' + (load("tema", "claro") === x[0] ? ' checked' : '') + '>' + x[1] + '</label>'; }).join("") + '</div></div><button class="btn" type="button" data-cancel>Pronto</button></form>';
  modal.hidden = false;
  document.getElementById("famForm").addEventListener("change", function (e) { if (e.target.name === "ptema") { save("tema", e.target.value); aplicarTema(); } });
}
function radios(nome, op, v) { return '<div class="radios">' + op.map(function (x) { return '<label class="chip"><input type="radio" name="' + nome + '" value="' + x[0] + '"' + (x[0] === v ? ' checked' : '') + '>' + x[1] + '</label>'; }).join("") + '</div>'; }
function marcado(n) { return (document.querySelector('input[name="' + n + '"]:checked') || {}).value || ""; }
function maisDias(iso, n) { var d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return isoDe(d); }
/* id vazio = novo. tipo: "filho", "gravidez" ou "nasceu" (a gravidez vira bebê) */
function formFilho(id, tipo) {
  var novo = !id, p = novo ? { nome: "", nasc: "", meses: tipo === "gravidez" ? 0 : 10 } : Object.assign({}, perfilDe(id)), nasceu = tipo === "nasceu", grav = !nasceu && (novo ? tipo === "gravidez" : !!p.gravida), g = p.dum ? gest(p.dum) : null, ops = "";
  for (var i = 0; i <= 108; i++) ops += '<option value="' + i + '"' + (i === (nasceu ? 0 : p.meses) ? " selected" : "") + '>' + idadeTxt(i) + '</option>';
  modal.innerHTML = '<form class="card" id="perfilForm" novalidate><h2>' + (nasceu ? "Parabéns! Bem-vindo ao mundo" : grav ? (novo ? "Sua gravidez" : "Editar gravidez") : novo ? "Sobre o bebê ou a criança" : "Editar perfil") + '</h2>' +
    '<div class="field"><label for="pNome">Nome' + (grav ? ' (se já escolheu)' : '') + '</label><input id="pNome" type="text" maxlength="30" autocomplete="off" value="' + esc(p.nome) + '"></div>' +
    (grav ? '<div class="field"><span style="font-weight:700">Como você quer contar as semanas?</span>' + radios("pMet", [["dum", "Última menstruação"], ["dpp", "Data prevista do parto"], ["us", "Semanas de hoje"]], p.dum ? "dpp" : "dum") + '</div>' +
      '<div class="field" data-met="dum"><label for="pDum">Primeiro dia da última menstruação</label><input id="pDum" type="date" max="' + hojeISO() + '" value="' + (p.dum || "") + '"></div>' +
      '<div class="field" data-met="dpp"><label for="pDpp">Data prevista do parto</label><input id="pDpp" type="date" value="' + (g ? isoDe(g.dpp) : "") + '"><small>Está no ultrassom ou na Caderneta da Gestante.</small></div>' +
      '<div class="row2" data-met="us"><div class="field"><label for="pSem">Semanas</label><input id="pSem" type="number" inputmode="numeric" min="1" max="42" value="' + (g ? g.s : "") + '"></div><div class="field"><label for="pDia">Dias</label><input id="pDia" type="number" inputmode="numeric" min="0" max="6" value="' + (g ? g.r : 0) + '"></div></div>'
      : '<div class="field"><span style="font-weight:700">É menina ou menino?</span>' + radios("pSexo", [["f", "Menina"], ["m", "Menino"]], p.sexo || (novo || nasceu ? "" : "f")) + '</div>' +
      '<div class="field"><label for="pNasc">Data de nascimento</label><input id="pNasc" type="date" max="' + hojeISO() + '" value="' + esc(nasceu ? hojeISO() : p.nasc) + '"><small>Com a data, a idade e a fase mudam sozinhas a cada mês.</small></div>' +
      (nasceu ? '<div class="row2"><div class="field"><label for="pPeso">Peso (kg)</label><input id="pPeso" type="number" inputmode="decimal" step="0.001" min="0.3" max="7" placeholder="Ex.: 3,2"></div><div class="field"><label for="pAlt">Altura (cm)</label><input id="pAlt" type="number" inputmode="decimal" step="0.1" min="20" max="65"></div></div>' : '<div class="field"><label for="pMeses">Ou escolha a idade</label><select id="pMeses">' + ops + '</select></div>')) +
    '<p class="err" id="pErr" role="alert" hidden></p>' + (!novo && !nasceu && filhos.length > 1 ? xbtn("apagar:" + id, "Apagar do app", "btn ghost") : "") +
    '<div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  modal.hidden = false; modal.firstChild.scrollTop = 0;
  var f = document.getElementById("perfilForm"), mostra = function () { var v = marcado("pMet"); f.querySelectorAll("[data-met]").forEach(function (x) { x.hidden = x.dataset.met !== v; x.style.display = x.hidden ? "none" : ""; }); };
  if (grav) { mostra(); f.addEventListener("change", mostra); }
  var pm = document.getElementById("pMeses"); if (pm) pm.addEventListener("change", function () { document.getElementById("pNasc").value = ""; });
  f.addEventListener("submit", function (e) {
    e.preventDefault(); var v = function (x) { return document.getElementById(x).value.trim(); }, er = document.getElementById("pErr"), erro = function (t) { er.hidden = false; er.textContent = t; er.scrollIntoView({ block: "nearest" }); }, n = Object.assign({}, p, { nome: v("pNome") });
    if (grav) {
      var mt = marcado("pMet"), dum = mt === "dum" ? v("pDum") : mt === "dpp" ? (v("pDpp") ? maisDias(v("pDpp"), -280) : "") : (v("pSem") ? maisDias(hojeISO(), -(parseInt(v("pSem"), 10) * 7 + (parseInt(v("pDia"), 10) || 0))) : "");
      if (!dum) return erro(mt === "us" ? "Coloque o número de semanas." : "Escolha a data.");
      if (dum > hojeISO() || gest(dum).s > 43) return erro("Essa data não combina com uma gravidez de agora. Confira, por favor.");
      n.gravida = true; n.dum = dum; n.nasc = ""; n.meses = 0;
    } else {
      n.sexo = marcado("pSexo"); n.nasc = v("pNasc"); if (!n.sexo) return erro("Escolha menina ou menino, para o app falar do jeito certo.");
      if (n.nasc && n.nasc > hojeISO()) return erro("A data de nascimento está no futuro. Se ainda não nasceu, use Gravidez.");
      if (nasceu) { if (!n.nasc) return erro("Coloque a data de nascimento."); n.semNasc = Math.floor((new Date(n.nasc + "T12:00:00") - new Date(p.dum + "T12:00:00")) / 6048e5); if (n.semNasc < 20 || n.semNasc > 44) return erro("Essa data não combina com a gravidez anotada. Confira o dia."); delete n.gravida; n.meses = 0; }
      else n.meses = parseInt(v("pMeses"), 10);
    }
    if (novo) { id = filhos.length ? String(filhos.reduce(function (a, x) { return Math.max(a, +x); }, 0) + 1) : "1"; filhos.push(id); }
    save("filhos", filhos); ativo = id; perfil = n; save("perfil", n);
    if (n.nasc && (novo || nasceu || n.nasc !== p.nasc)) save("celebrado", marcoAtual(mesesDe(n)) || 0); // não solta festa antiga ao cadastrar
    modal.hidden = true; var bv = document.getElementById("boas");
    abrirFilho(id, nasceu ? "inicio" : novo ? "inicio" : tab); if (bv) boasVindas(true);
    if (nasceu) { var pe = v2("pPeso"), al = v2("pAlt"); albCarregar().then(function () { return albSalvar(Object.assign({}, ALB.nasc || {}, { k: "nasc", peso: pe, altura: al })); }).catch(function () {}); if (pe || al) save("medidas", load("medidas", []).filter(function (x) { return x.id !== "nasc"; }).concat({ id: "nasc", data: n.nasc, peso: pe ? +pe : null, altura: al ? +al : null })); }
    function v2(x) { var c = f.querySelector("#" + x); return c ? c.value : ""; }
  });
}
function apagarFilho(id, bt) {
  if (bt.dataset.certeza !== "1") { bt.dataset.certeza = "1"; bt.textContent = "Apagar tudo de " + nomeFilho(perfilDe(id)) + "? Toque de novo"; return; }
  var px = "babyli:" + prefixo(id), ks = []; try { for (var i = 0; i < localStorage.length; i++) ks.push(localStorage.key(i)); } catch (e) {}
  ks.forEach(function (k) { if (id === "1" ? /^babyli:/.test(k) && !/^babyli:(tema|som|favs|filhos|ativo|foto:|c\d+:)/.test(k) : k.indexOf(px) === 0) localStorage.removeItem(k); });
  filhos = filhos.filter(function (x) { return x !== id; }); save("filhos", filhos);
  albTudo().then(function (l) { return idb().then(function (db) { var tx = db.transaction("album", "readwrite"); l.forEach(function (x) { if (donoAlb(x.k) === id) tx.objectStore("album").delete(x.k); }); }); }).catch(function () {});
  modal.hidden = true; abrirFilho(filhos[0]);
}
/* ---------- álbum de cada um ---------- */
function donoAlb(k) { var m = /^c(\d+)\|/.exec(k); return m ? m[1] : "1"; }
function albTudo() { return idb().then(function (db) { return new Promise(function (ok, erro) { var r = db.transaction("album").objectStore("album").getAll(); r.onsuccess = function () { ok(r.result || []); }; r.onerror = function () { erro(r.error); }; }); }); }
function albPor(o) { return idb().then(function (db) { return new Promise(function (ok, erro) { var tx = db.transaction("album", "readwrite"); tx.objectStore("album").put(o); tx.oncomplete = ok; tx.onerror = function () { erro(tx.error); }; }); }); }
/* ---------- primeira abertura ---------- */
function boasVindas(segunda) {
  var b = document.getElementById("boas"); if (!b) { b = document.createElement("div"); b.id = "boas"; b.className = "boas"; document.body.appendChild(b); document.body.style.overflow = "hidden"; }
  b.innerHTML = '<div class="wrap">' + (segunda ? '<h1>Tudo pronto</h1><p class="lead">Tem mais filhos? Adicione quantos quiser. Depois dá para mudar tocando no nome, no topo do app.</p>' + listaFilhos() + xbtn("comecar", "Começar a usar", "btn")
    : '<h1>Que bom ter você aqui</h1><p class="lead">Escolha como quer começar. Depois você pode adicionar quantos filhos quiser.</p><button class="escolha" type="button" data-x="novo:gravidez">' + DES.cena("gmente") + '<b>Estou grávida</b><small>Semanas, tamanho do bebê em frutas e pré-natal</small></button><button class="escolha" type="button" data-x="novo:filho">' + DES.cena("brincar") + '<b>Meu bebê já nasceu</b><small>Comida, sono, vacinas e álbum, até os 8 anos</small></button>' +
      '<p class="muted">Já usava o BabyLi em outro celular? <label class="link" for="restaurar" tabindex="0">Restaurar minha cópia</label></p><input type="file" id="restaurar" accept="application/json,.json" hidden><p class="muted" id="bkMsg" aria-live="polite">' + (ui.bkMsg || "") + '</p>') + '</div>';
  b.scrollTop = 0;
}
/* ---------- menino ou menina ---------- */
var MASC = [["ela", "ele"], ["dela", "dele"], ["nela", "nele"], ["sua bebê", "seu bebê"], ["minha bebê", "meu bebê"], ["da bebê", "do bebê"], ["a bebê", "o bebê"], ["à bebê", "ao bebê"], ["sozinha", "sozinho"], ["sentada", "sentado"], ["acordada", "acordado"], ["parada ou irritada", "parado ou irritado"], ["satisfeita", "satisfeito"], ["sonolenta demais", "sonolento demais"], ["pronta: fica seca", "pronto: fica seco"], ["recém-nascida", "recém-nascido"], ["deite-a", "deite-o"], ["coloque-a", "coloque-o"]];
var MASC_RE = new RegExp("(^|[^\\wÀ-ÿ])(" + MASC.map(function (x) { return x[0]; }).sort(function (a, b) { return b.length - a.length; }).join("|") + ")(?![\\wÀ-ÿ])", "gi"), MASC_MAPA = {}; MASC.forEach(function (x) { MASC_MAPA[x[0]] = x[1]; });
function paraMenino(s) { return s.replace(MASC_RE, function (_, a, w) { var r = MASC_MAPA[w.toLowerCase()]; return a + (w.charAt(0) !== w.charAt(0).toLowerCase() ? r.charAt(0).toUpperCase() + r.slice(1) : r); }); }
function ajustarGenero(raiz) {
  if (perfil.sexo !== "m" || perfil.gravida || !raiz.querySelectorAll) return;
  var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) { if (n.parentNode.closest("textarea, [data-eu], #boas")) continue; var t = paraMenino(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  raiz.querySelectorAll("[aria-label],[placeholder],[alt]").forEach(function (x) { ["aria-label", "placeholder", "alt"].forEach(function (a) { var v = x.getAttribute(a); if (v) { var r = paraMenino(v); if (r !== v) x.setAttribute(a, r); } }); });
}
/* ---------- toques ---------- */
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":"), a = p[0], v = p[1];
  if (a === "sono") { if (v === "virou") { var l = lerSono(); l[l.length - 1].k = "n"; gravarSono(l); keepRender(); } else anotarSono(v); }
  else if (a === "sonoed") corrigirSono(v);
  else if (a === "sonodes") { var s = lerSono(); s.pop(); gravarSono(s); keepRender(); }
  else if (a === "filho") { modal.hidden = true; if (v !== ativo) abrirFilho(v); if (document.getElementById("boas")) boasVindas(true); }
  else if (a === "editar") formFilho(v); else if (a === "novo") formFilho(null, v); else if (a === "apagar") apagarFilho(v, b); else if (a === "nasceu") formFilho(ativo, "nasceu");
  else if (a === "comecar") { document.getElementById("boas").remove(); document.body.style.overflow = ""; window.scrollTo(0, 0); }
  else if (a === "gsem") { ui.gSem = +v; keepRender(); document.getElementById("gsemTopo").scrollIntoView({ block: "center" }); }
  else if (a === "barriga") editarBarriga(+v);
  else if (a === "delpress") { save("gpressao", load("gpressao", []).filter(function (x) { return String(x.id) !== v; })); keepRender(); }
});
document.addEventListener("change", function (e) { if (e.target.id === "sonoDormir" && e.target.value) { save("sonoDormir", e.target.value); keepRender(); } });
