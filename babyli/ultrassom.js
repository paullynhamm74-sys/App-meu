/* BabyLi: ultrassons da gravidez e fotos de quando estava grávida.
   Fontes: Caderneta Brasileira da Gestante (Ministério da Saúde); NHS "Ultrasound scans in pregnancy", "12-week scan" e "20-week screening scan"; ACOG "Ultrasound Exams".
   No álbum: "bar-20" = barriga da semana 20; "us-<n>" = ultrassom; "gf-<n>" = outras fotos da gravidez. */
var ULTRAS = [ // id, nome, de, até, quando, para quê, como é
  ["primeiro", "Primeiro ultrassom", 7, 12, "De preferência entre 7 e 12 semanas", "Confirma o tempo de gravidez e a data prevista, ouve o coração e vê se é um bebê ou mais.", "No começo costuma ser pela vagina. Pode incomodar um pouco, mas não machuca o bebê."],
  ["morf1", "Morfológico do 1º trimestre", 11, 14, "Entre 11 e 14 semanas", "Mede a nuca do bebê (translucência nucal) e avalia o risco de algumas síndromes.", "Quase sempre por cima da barriga. Tem prazo: marque com antecedência."],
  ["morf2", "Morfológico do 2º trimestre", 18, 24, "Entre 18 e 24 semanas", "Olha o corpo do bebê com calma: coração, cérebro, rosto, rins, braços e pernas. Vê também a placenta.", "Dura uns 30 minutos, ou mais se o bebê não ajudar na posição. Muitas vezes já dá para ver o sexo."],
  ["cresc", "Crescimento e Doppler", 28, 40, "No 3º trimestre, se a equipe pedir", "Vê o peso, a posição, o líquido e a passagem de sangue para o bebê.", "Por cima da barriga. O Doppler deixa ouvir e medir o sangue passando."],
  ["d3", "3D ou 4D", 26, 32, "Opcional. Costuma ficar melhor entre 26 e 32 semanas", "Mostra o rostinho em volume. É lembrança: não substitui o morfológico.", "Depende da posição do bebê. Faça sempre com profissional de saúde."]
];
var TIPOS_F = [["barriga", "Barriga"], ["ultra", "Ultrassom"], ["descoberta", "Descoberta"], ["cha", "Chá ou revelação"], ["ensaio", "Ensaio"], ["quarto", "Quartinho e enxoval"], ["familia", "Família"], ["outra", "Outra"]];
function nomeTipo(t, l) { var x = l.filter(function (y) { return y[0] === t; })[0]; return x ? x[1] : ""; }
function semNaData(iso) { if (!perfil.dum || !iso) return null; var s = Math.floor((new Date(iso + "T12:00:00") - new Date(perfil.dum + "T12:00:00")) / 6048e5); return s >= 1 && s <= 42 ? s : null; }
function ultrasG() { return Object.keys(ALB).filter(function (k) { return k.indexOf("us-") === 0; }).map(function (k) { return ALB[k]; }).sort(function (a, b) { return (b.data || "").localeCompare(a.data || "") || b.k.localeCompare(a.k); }); }
function pesoUs(g) { return +g >= 1000 ? (+g / 1000).toFixed(2).replace(".", ",") + " kg" : g + " g"; }
function viewUltra(g) {
  var l = ultrasG(), s = g.s, h = '<button class="btn" type="button" data-x="us:novo">' + ic("i-camera") + 'Guardar um ultrassom</button>';
  if (albErro) h += '<p class="warnbox" style="margin:0">' + albErro + '</p>';
  h += '<section class="block"><h2>Meus ultrassons</h2>' + (!albPronto ? '<p class="empty">Abrindo o álbum…</p>' : l.length ? '<div class="uslist">' + l.map(function (x) {
    var d = [x.data ? dataBR(x.data) : "", x.sem ? x.sem + " semanas" : ""].filter(Boolean).join(" · "), m = [x.peso ? "Peso " + pesoUs(x.peso) : "", x.bpm ? x.bpm + " batimentos por minuto" : ""].filter(Boolean).join(" · ");
    return '<button class="uscard" type="button" data-x="us:' + x.k + '"><span class="ph">' + (x.foto ? '<img src="' + x.foto + '" alt="Imagem do ultrassom">' : ic("i-camera")) + '</span><span class="ut"><b>' + (nomeTipo(x.tipo, ULTRAS) || "Ultrassom") + '</b><small>' + esc(d) + '</small>' + (m ? '<small>' + esc(m) + '</small>' : '') + (x.nota ? '<small class="un">' + esc(x.nota) + '</small>' : '') + '</span></button>';
  }).join("") + '</div>' : '<p class="empty">Tire uma foto da imagem do exame e guarde aqui, com a data e o que o médico falou.</p>') + '</section>';
  h += '<section class="block"><h2>Quais são e quando</h2><div class="uslista">' + ULTRAS.map(function (x) {
    var feito = l.some(function (y) { return y.tipo === x[0]; }), agora = s >= x[2] && s <= x[3];
    return '<article class="usinfo' + (agora && !feito ? ' now' : '') + '"><header><b>' + x[1] + '</b><span class="tag ' + (feito ? "ok" : agora ? "warn" : "age") + '">' + (feito ? "Feito" : agora ? "É agora" : s < x[2] ? "A partir de " + x[2] + " sem." : "Já passou") + '</span></header><p class="uq">' + x[4] + '</p><p>' + x[5] + '</p><p class="muted">' + x[6] + '</p></article>';
  }).join("") + '</div></section>';
  h += '<section class="block"><h2>Para ir ao exame</h2><ul class="gsteps">' + ["Leve o pedido, os documentos, a Caderneta da Gestante e os exames anteriores.", "Pergunte antes se precisa ir com a bexiga cheia.", "Use roupa de duas peças, fácil de levantar.", "Pode levar acompanhante. Confirme se crianças podem entrar.", "Quer saber o sexo, ou prefere surpresa? Avise no começo. Nem sempre dá para ver, e pode haver engano."].map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></section>';
  h += '<p class="note"><b>Quantos eu preciso fazer?</b> A lista de rotina do Ministério da Saúde traz o primeiro, entre 7 e 12 semanas. Os outros dependem da sua equipe, da cidade e do convênio. Não há risco conhecido para o bebê, mas o exame deve ter indicação de um profissional.</p>';
  h += '<p class="warnbox" style="margin:0">Sangramento, perda de líquido, dor forte ou bebê mexendo menos: vá à maternidade. Não espere o próximo ultrassom.</p>';
  return h + '<p class="fonte">Fontes: Caderneta Brasileira da Gestante, serviço de saúde do Reino Unido (NHS) e colégio americano de obstetras (ACOG). O ultrassom não encontra tudo: quem explica o resultado é a sua equipe.</p>';
}
function editarUltra(k) {
  var novo = k === "novo", a = novo ? { data: hojeISO(), sem: semNaData(hojeISO()), tipo: "" } : ALB[k]; if (!a) return; if (novo) k = "us-" + Date.now();
  modal.innerHTML = '<form class="card" id="edForm"><h2>Ultrassom</h2>' + editorFoto(a.foto) +
    '<div class="field"><label for="usTipo">Qual foi</label><select id="usTipo"><option value="">Outro ou não sei</option>' + ULTRAS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === a.tipo ? " selected" : "") + '>' + x[1] + '</option>'; }).join("") + '</select></div>' +
    '<div class="row2"><div class="field"><label for="usData">Data</label><input id="usData" type="date" max="' + hojeISO() + '" value="' + esc(a.data || "") + '"></div><div class="field"><label for="usSem">Semanas</label><input id="usSem" type="number" inputmode="numeric" min="3" max="43" value="' + esc(a.sem || "") + '"></div></div>' +
    '<div class="row2"><div class="field"><label for="usPeso">Peso do bebê (g)</label><input id="usPeso" type="number" inputmode="numeric" min="1" max="6500" placeholder="Ex.: 360" value="' + esc(a.peso || "") + '"></div><div class="field"><label for="usBpm">Batimentos</label><input id="usBpm" type="number" inputmode="numeric" min="50" max="250" placeholder="Ex.: 150" value="' + esc(a.bpm || "") + '"></div></div>' +
    '<div class="field"><label for="edNota">O que o médico falou</label><textarea id="edNota" rows="3" maxlength="800">' + esc(a.nota || "") + '</textarea></div>' + (novo ? "" : xbtn("fgdel:" + k, "Apagar este ultrassom", "btn ghost")) +
    '<div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  document.getElementById("usData").addEventListener("change", function () { var s = semNaData(this.value); if (s) document.getElementById("usSem").value = s; });
  ligarEditor(function () {
    var v = function (i) { return document.getElementById(i).value.trim(); }, o = { k: k, foto: ui.edFoto, tipo: v("usTipo"), data: v("usData"), sem: +v("usSem") || null, peso: v("usPeso"), bpm: v("usBpm"), nota: v("edNota") };
    if (perfil.gravida && o.tipo === "primeiro") { var ex = load("gex", {}); if (!ex.us1) { ex.us1 = o.data || hojeISO(); save("gex", ex); } }
    return albSalvar(o);
  });
}
/* ---------- fotos da gravidez (também para quem já teve o bebê) ---------- */
function fotosG() {
  return Object.keys(ALB).map(function (k) {
    var a = ALB[k], bar = k.indexOf("bar-") === 0, us = k.indexOf("us-") === 0; if (!bar && !us && k.indexOf("gf-") !== 0) return null; if (us && !a.foto) return null;
    var sem = bar ? +k.slice(4) : us ? a.sem : null;
    return { k: k, a: a, sem: sem, mes: sem ? mesG(sem) : a.mes || 0, tipo: bar ? "barriga" : us ? "ultra" : a.tipo || "outra", x: bar ? "barriga:" + sem : us ? "us:" + k : "fg:" + k };
  }).filter(Boolean).sort(function (a, b) { return (a.mes || 99) - (b.mes || 99) || (a.sem || 0) - (b.sem || 0) || a.k.localeCompare(b.k); });
}
function mesNome(m) { return m ? m + "º mês" : "Sem o mês"; }
function galeriaG() {
  var l = fotosG(), f = ui.fgF || "tudo", com = TIPOS_F.filter(function (t) { return l.some(function (x) { return x.tipo === t[0]; }); }), h = "";
  if (f !== "tudo" && !com.some(function (t) { return t[0] === f; })) f = "tudo";
  h += '<div class="block" style="gap:10px"><button class="btn" type="button" data-x="fg:novo">' + ic("i-camera") + 'Adicionar fotos da gravidez</button><p class="muted" style="margin:0;text-align:center">Dá para escolher várias de uma vez.</p></div>';
  if (!l.length) return h + '<section class="block"><h2>O que guardar aqui</h2><div class="months">' + TIPOS_F.slice(0, 6).map(function (t) { return '<button class="mtile" type="button" data-x="fg:novo:' + t[0] + '"><span class="ph">' + ic("i-plus") + '</span><span class="lb"><b>' + t[1] + '</b><small>pôr foto</small></span></button>'; }).join("") + '</div></section>';
  if (com.length > 1) h += '<div class="pgf" role="group" aria-label="Tipo de foto">' + [["tudo", "Todas"]].concat(com).map(function (t) { return '<button type="button" data-x="fgf:' + t[0] + '" aria-pressed="' + (t[0] === f) + '">' + t[1] + '</button>'; }).join("") + '</div>';
  var v = l.filter(function (x) { return f === "tudo" || x.tipo === f; }), meses = []; v.forEach(function (x) { if (meses.indexOf(x.mes) < 0) meses.push(x.mes); });
  return h + meses.map(function (m) {
    return '<section class="block"><h2>' + mesNome(m) + '</h2><div class="months">' + v.filter(function (x) { return x.mes === m; }).map(function (x) { return '<button class="mtile" type="button" data-x="' + x.x + '"><span class="ph">' + (x.a.foto ? '<img src="' + x.a.foto + '" alt="' + nomeTipo(x.tipo, TIPOS_F) + '">' : ic("i-camera")) + '</span><span class="lb"><b>' + (x.sem ? x.sem + " semanas" : nomeTipo(x.tipo, TIPOS_F)) + '</b><small>' + (x.sem ? nomeTipo(x.tipo, TIPOS_F) : x.a.nota ? esc(x.a.nota.slice(0, 28)) : "") + '</small></span></button>'; }).join("") + '</div></section>';
  }).join("");
}
function editarFotoG(k, tipo) {
  var novo = k === "novo", a = novo ? { tipo: tipo || "barriga", mes: 0 } : ALB[k]; if (!a) return; ui.fgN = [];
  modal.innerHTML = '<form class="card" id="edForm"><h2>' + (novo ? "Fotos da gravidez" : "Foto da gravidez") + '</h2>' +
    (novo ? '<div class="fgprev" id="fgPrev">' + ic("i-camera") + '</div><label class="btn ghost" for="fgArq" style="text-align:center">Escolher fotos</label><input type="file" id="fgArq" accept="image/*" multiple hidden><p class="muted" id="fgMsg" role="status" style="margin:0"></p><p class="err" id="edErr" role="alert" hidden></p>' : editorFoto(a.foto)) +
    '<div class="field"><span style="font-weight:700">O que é</span>' + radios("fgTipo", TIPOS_F, a.tipo) + '</div>' +
    '<div class="field"><label for="fgMes">Mês da gravidez</label><select id="fgMes"><option value="0">Não lembro</option>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (m) { return '<option value="' + m + '"' + (m === a.mes ? " selected" : "") + '>' + m + 'º mês</option>'; }).join("") + '</select></div>' +
    '<div class="field"><label for="edNota">Uma lembrança' + (novo ? " (se quiser)" : "") + '</label><textarea id="edNota" rows="2" maxlength="600" placeholder="Ex.: primeira vez que apareceu a barriga.">' + esc(a.nota || "") + '</textarea></div>' + (novo ? "" : xbtn("fgdel:" + k, "Apagar esta foto", "btn ghost")) +
    '<div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  ui.fgLendo = null;
  ligarEditor(function () {
    var base = { tipo: marcado("fgTipo") || "outra", mes: +document.getElementById("fgMes").value, nota: document.getElementById("edNota").value.trim() };
    if (!novo) return ui.edFoto || base.nota ? albSalvar(Object.assign({ k: k, foto: ui.edFoto }, base)) : albApagar(k);
    return Promise.resolve(ui.fgLendo).then(function () {
      var l = ui.fgN, er = document.getElementById("edErr"), t = Date.now();
      if (!l.length) { er.hidden = false; er.textContent = "Escolha pelo menos uma foto."; return new Promise(function () {}); }
      ui.fgN = []; return l.reduce(function (p, f, i) { return p.then(function () { return albSalvar(Object.assign({ k: "gf-" + t + "-" + String(i).padStart(3, "0"), foto: f }, base)); }); }, Promise.resolve()).then(function () { ui.fgF = "tudo"; }, function (e) { ui.fgN = l; throw e; });
    });
  });
}
function lerFotosG(arqs) {
  var l = [].slice.call(arqs), msg = document.getElementById("fgMsg"), prev = document.getElementById("fgPrev"), er = document.getElementById("edErr"), ruins = 0, minhas = ui.fgN = []; er.hidden = true;
  ui.fgLendo = l.reduce(function (p, f, i) { return p.then(function () { msg.textContent = "Preparando " + (i + 1) + " de " + l.length + "…"; return redimensionar(f, 1280, 0.82).then(function (u) { minhas.push(u); }, function () { ruins++; }); }); }, Promise.resolve()).then(function () {
    prev.innerHTML = minhas.length ? minhas.slice(0, 8).map(function (u) { return '<img src="' + u + '" alt="">'; }).join("") + (minhas.length > 8 ? '<b>+' + (minhas.length - 8) + '</b>' : '') : ic("i-camera");
    msg.textContent = minhas.length ? minhas.length + (minhas.length === 1 ? " foto escolhida." : " fotos escolhidas.") : ""; if (ruins) { er.hidden = false; er.textContent = ruins === 1 ? "Uma foto não abriu. Tente outra." : ruins + " fotos não abriram. Tente outras."; }
  });
}
document.addEventListener("change", function (e) { if (e.target.id === "fgArq" && e.target.files.length) lerFotosG(e.target.files); });
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":");
  if (p[0] === "us") editarUltra(p[1]);
  else if (p[0] === "fg") editarFotoG(p[1], p[2]);
  else if (p[0] === "fgf") { ui.fgF = p[1]; keepRender(); }
  else if (p[0] === "galb") { ui.galb = p[1]; keepRender(); }
  else if (p[0] === "fgdel") { if (b.dataset.certeza !== "1") { b.dataset.certeza = "1"; b.textContent = "Apagar mesmo? Toque de novo"; return; } albApagar(p[1]).then(function () { modal.hidden = true; keepRender(); }); }
});
