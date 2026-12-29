/* BabyLi: álbum da família. Fotos do bebê com a mamãe, o papai, os avós, os irmãos…
   Ficam junto das outras do álbum, no próprio celular (chaves "fam-…": foto, quem, outro, data, nota). Usa a escolha de várias fotos de ultrassom.js. */
var QUEM_F = [["todos", "Todo mundo"], ["mamae", "Mamãe"], ["papai", "Papai"], ["irmaos", "Irmãos"], ["vovoa", "Vovó"], ["vovoo", "Vovô"], ["tios", "Tios"], ["primos", "Primos"], ["padrinhos", "Padrinhos"], ["amigos", "Amigos"], ["pet", "Bichinho"]];
function pessoasF(a) { var l = (a.quem || []).map(function (q) { return nomeTipo(q, QUEM_F); }).filter(Boolean); if (a.outro) l.push(a.outro); return l; }
function nomesF(a) { var l = pessoasF(a); return !l.length ? "Família" : l.length === 1 ? l[0] : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]; }
function fotosF() { return Object.keys(ALB).filter(function (k) { return k.indexOf("fam-") === 0; }).map(function (k) { return ALB[k]; }).sort(function (a, b) { return (b.data || "").localeCompare(a.data || "") || b.k.localeCompare(a.k); }); }
function temF(a, f) { return f === "tudo" || (f.indexOf("o:") === 0 ? norm(a.outro || "") === f.slice(2) : (a.quem || []).indexOf(f) >= 0); }
function filtrosF(l) {
  var r = QUEM_F.filter(function (q) { return l.some(function (a) { return temF(a, q[0]); }); }), v = {};
  l.forEach(function (a) { var n = norm(a.outro || ""); if (n && !v[n]) { v[n] = 1; r.push(["o:" + n, a.outro]); } });
  return r;
}
function vistasF() { var l = fotosF(), f = ui.famF || "tudo"; if (f !== "tudo" && !filtrosF(l).some(function (x) { return x[0] === f; })) f = ui.famF = "tudo"; return l.filter(function (a) { return temF(a, f); }); }
function idadeF(a) { var n = nascDate(); if (!a.data || !n) return ""; var d = new Date(a.data + "T12:00:00"); return d < n ? "" : idadeTxt(Math.max(0, mesesEntre(n, d))); }
function viewFamiliaAlb() {
  var l = fotosF(), v = vistasF(), f = ui.famF || "tudo", com = filtrosF(l), anos = [];
  var h = '<div class="block" style="gap:10px"><button class="btn" type="button" data-x="fam:novo">' + ic("i-camera") + 'Adicionar fotos da família</button><p class="muted" style="margin:0;text-align:center">Dá para escolher várias de uma vez.</p></div>';
  if (!l.length) return h + '<section class="block"><h2>Com quem é a primeira foto?</h2><div class="months">' + QUEM_F.slice(0, 9).map(function (q) { return '<button class="mtile" type="button" data-x="fam:novo:' + q[0] + '"><span class="ph">' + ic("i-plus") + '</span><span class="lb"><b>' + q[1] + '</b><small>pôr foto</small></span></button>'; }).join("") + '</div></section>';
  if (com.length > 1) h += '<div class="pgf" role="group" aria-label="Quem está na foto" data-eu>' + [["tudo", "Todas"]].concat(com).map(function (t) { return '<button type="button" data-famf="' + esc(t[0]) + '" aria-pressed="' + (t[0] === f) + '">' + esc(t[1]) + '</button>'; }).join("") + '</div>';
  h += '<p class="muted" style="margin:0">' + (v.length === 1 ? "1 foto guardada." : v.length + " fotos guardadas.") + '</p>';
  v.forEach(function (a) { var y = (a.data || "").slice(0, 4); if (anos.indexOf(y) < 0) anos.push(y); });
  return h + anos.map(function (y) {
    return '<section class="block"><h2>' + (y || "Sem data") + '</h2><div class="famg">' + v.filter(function (a) { return (a.data || "").slice(0, 4) === y; }).map(function (a) {
      var i = idadeF(a); return '<button class="famp" type="button" data-x="famver:' + a.k + '" data-eu><img src="' + a.foto + '" alt="Foto com ' + esc(nomesF(a)) + '" loading="lazy"><span><b>' + esc(nomesF(a)) + '</b>' + (a.data ? '<small>' + dataBR(a.data) + (i ? " · " + i : "") + '</small>' : a.nota ? '<small>' + esc(a.nota.slice(0, 40)) + '</small>' : '') + '</span></button>'; }).join("") + '</div></section>';
  }).join("");
}
/* foto grande, passando de uma para outra */
function verFam(k) {
  var l = vistasF(), i = l.map(function (a) { return a.k; }).indexOf(k), a = l[i]; if (!a) return;
  var id = idadeF(a), n = l.length;
  folha('<figure class="famver" data-eu><img src="' + a.foto + '" alt="Foto com ' + esc(nomesF(a)) + '"><figcaption><h1>' + esc(nomesF(a)) + '</h1>' + (a.data ? '<p class="muted">' + dataBR(a.data) + (id ? " · " + id : "") + '</p>' : '') + (a.nota ? '<p class="famnota">' + esc(a.nota) + '</p>' : '') + '</figcaption></figure>' +
    (n > 1 ? '<div class="famnav"><button class="iconbtn" type="button" data-x="famver:' + l[(i + n - 1) % n].k + '" aria-label="Foto anterior">' + ic("i-back") + '</button><span role="status">' + (i + 1) + ' de ' + n + '</span><button class="iconbtn prox" type="button" data-x="famver:' + l[(i + 1) % n].k + '" aria-label="Próxima foto">' + ic("i-back") + '</button></div>' : '') +
    '<button class="btn ghost" type="button" data-x="fam:' + a.k + '">' + ic("i-edit") + 'Editar ou apagar</button>', "familia");
}
function caixas(nome, op, v) { return '<div class="radios">' + op.map(function (x) { return '<label class="chip"><input type="checkbox" name="' + nome + '" value="' + x[0] + '"' + (v.indexOf(x[0]) >= 0 ? ' checked' : '') + '>' + x[1] + '</label>'; }).join("") + '</div>'; }
function marcados(n) { return [].map.call(document.querySelectorAll('input[name="' + n + '"]:checked'), function (x) { return x.value; }); }
function editarFam(k, quem) {
  var novo = k === "novo", a = novo ? { quem: quem ? [quem] : [] } : ALB[k]; if (!a) return; ui.fgN = []; ui.fgLendo = null;
  var irmaos = novo ? filhos.filter(function (id) { return id !== ativo && !perfilDe(id).gravida; }) : [];
  modal.innerHTML = '<form class="card" id="edForm"><h2>' + (novo ? "Fotos da família" : "Foto da família") + '</h2>' +
    (novo ? '<div class="fgprev" id="fgPrev">' + ic("i-camera") + '</div><label class="btn ghost" for="fgArq" style="text-align:center">Escolher fotos</label><input type="file" id="fgArq" accept="image/*" multiple hidden><p class="muted" id="fgMsg" role="status" style="margin:0"></p><p class="err" id="edErr" role="alert" hidden></p>' : editorFoto(a.foto)) +
    '<div class="field"><span style="font-weight:700">Quem está na foto</span>' + caixas("famQ", QUEM_F, a.quem || []) + '</div>' +
    '<div class="field"><label for="famO">Outra pessoa (se quiser)</label><input id="famO" type="text" maxlength="40" autocomplete="off" placeholder="Ex.: bisa Maria" value="' + esc(a.outro || "") + '"></div>' +
    '<div class="field"><label for="edData">Quando foi (se lembrar)</label><input id="edData" type="date" max="' + hojeISO() + '" value="' + esc(a.data || "") + '"></div>' +
    '<div class="field"><label for="edNota">Uma lembrança (se quiser)</label><textarea id="edNota" rows="2" maxlength="600" placeholder="Ex.: domingo na casa da vovó.">' + esc(a.nota || "") + '</textarea></div>' +
    (irmaos.length ? '<div class="field" data-eu><span style="font-weight:700">Guardar também no álbum de</span>' + caixas("famI", irmaos.map(function (id) { return [id, esc(nomeFilho(perfilDe(id)))]; }), []) + '</div>' : '') +
    (novo ? "" : xbtn("famdel:" + k, "Apagar esta foto", "btn ghost")) +
    '<div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  ligarEditor(function () {
    var er = document.getElementById("edErr"), base = { quem: marcados("famQ"), outro: document.getElementById("famO").value.trim(), data: document.getElementById("edData").value, nota: document.getElementById("edNota").value.trim() }, tb = marcados("famI");
    function avisa(m) { er.hidden = false; er.textContent = m; er.scrollIntoView({ block: "center" }); return new Promise(function () {}); }
    if (!novo) return ui.edFoto ? albSalvar(Object.assign({ k: k, foto: ui.edFoto }, base)).then(function () { if (vistasF().some(function (x) { return x.k === k; })) verFam(k); else fecharCamada(); }) : avisa("Escolha uma foto ou toque em Apagar esta foto.");
    return Promise.resolve(ui.fgLendo).then(function () {
      var l = ui.fgN, t = Date.now(); if (!l.length) return avisa("Escolha pelo menos uma foto.");
      ui.fgN = []; return l.reduce(function (p, f, i) {
        return p.then(function () { var o = Object.assign({ k: "fam-" + t + "-" + String(i).padStart(3, "0"), foto: f }, base); return tb.reduce(function (q, id) { return q.then(function () { return albPor(Object.assign({}, o, { k: prefAlb(id) + o.k })); }); }, albSalvar(o)); });
      }, Promise.resolve()).then(function () { ui.famF = "tudo"; }, function (e) { ui.fgN = l; throw e; });
    });
  });
}
document.addEventListener("click", function (e) {
  var f = e.target.closest("[data-famf]"); if (f) { ui.famF = f.dataset.famf; return keepRender(); }
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":");
  if (p[0] === "fam") editarFam(p[1], p[2]);
  else if (p[0] === "famver") verFam(p[1]);
  else if (p[0] === "famdel") { if (b.dataset.certeza !== "1") { b.dataset.certeza = "1"; b.textContent = "Apagar mesmo? Toque de novo"; return; } albApagar(p[1]).then(function () { fecharCamada(); keepRender(); }); }
});
