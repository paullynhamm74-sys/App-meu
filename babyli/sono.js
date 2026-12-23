/* BabyLi: sonecas. A mãe anota a hora em que o bebê acordou ou dormiu; o app calcula a próxima soneca até a hora de dormir.
   Registros em babyli:sono = [{t: ms, k}] · k: "a" acordou, "d" soneca, "n" dormiu à noite, "s" hoje não tira mais soneca. O dia vira às 4h.
   As faixas (minutos acordado entre um sono e outro) são médias usadas por especialistas em sono; não são regra oficial. O total de horas é o recomendado pela SBP/AASM. */
var JANELAS = [ // ate: último mês da faixa · j: tempo acordado · n: sonecas por dia · d: soneca média · dormir: hora sugerida
  { ate: 0, j: [45, 60], n: [4, 8], d: 60, dormir: "21:00", tot: "14 a 17 horas" }, { ate: 2, j: [60, 90], n: [4, 6], d: 60, dormir: "20:30", tot: "14 a 17 horas" },
  { ate: 3, j: [75, 120], n: [4, 5], d: 50, dormir: "20:00", tot: "14 a 17 horas" }, { ate: 4, j: [90, 150], n: [3, 4], d: 50, dormir: "20:00", tot: "12 a 16 horas" },
  { ate: 6, j: [120, 180], n: [2, 3], d: 65, dormir: "20:00", tot: "12 a 16 horas" }, { ate: 8, j: [150, 210], n: [2, 3], d: 75, dormir: "20:00", tot: "12 a 16 horas" },
  { ate: 11, j: [180, 240], n: [2, 2], d: 75, dormir: "20:00", tot: "12 a 16 horas" }, { ate: 14, j: [200, 300], n: [1, 2], d: 80, dormir: "20:00", tot: "11 a 14 horas" },
  { ate: 17, j: [240, 330], n: [1, 2], d: 90, dormir: "20:00", tot: "11 a 14 horas" }, { ate: 35, j: [300, 360], n: [1, 1], d: 100, dormir: "20:00", tot: "11 a 14 horas" },
  { ate: 59, j: [330, 420], n: [0, 1], d: 60, dormir: "20:00", tot: "10 a 13 horas" }, { ate: 71, j: [600, 840], n: [0, 0], d: 0, dormir: "20:30", tot: "10 a 13 horas" }, { ate: 999, j: [600, 900], n: [0, 0], d: 0, dormir: "20:30", tot: "9 a 12 horas" }];
var MIN = 60000;
function janelaDe(m) { return JANELAS.filter(function (x) { return m <= x.ate; })[0]; }
function arred(ms) { return Math.round(ms / (5 * MIN)) * 5 * MIN; }
function hhmm(ms) { var d = new Date(ms); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
function durTxt(min) { min = Math.max(0, Math.round(min)); var h = Math.floor(min / 60), r = min % 60; return h ? h + " h" + (r ? " " + r + " min" : "") : r + " min"; }
function diaSono(ms) { var d = new Date(ms - 4 * 60 * MIN); return isoDe(d); }
function lerSono() { return load("sono", []).slice().sort(function (a, b) { return a.t - b.t; }); }
function gravarSono(l) { var lim = Date.now() - 60 * 24 * 60 * MIN; save("sono", l.filter(function (x) { return x.t > lim; })); }
function horaDormir(m) { return load("sonoDormir", "") || janelaDe(m).dormir; }
function dormirEm(ms, hora) { var d = new Date(ms - 4 * 60 * MIN), p = hora.split(":"); d.setHours(+p[0], +p[1], 0, 0); if (+p[0] < 4) d.setDate(d.getDate() + 1); return d.getTime(); }
/* conta principal: acordou em ms, com n sonecas já feitas hoje */
function preverSono(m, acordou, n, dormir, pulou) {
  var j = janelaDe(m), a = j.j[0], b = j.j[1], noite = { tipo: "n", em: arred(Math.min(Math.max(dormir, acordou + a * MIN), acordou + (b + 30) * MIN)) };
  if (m >= 60 || pulou) { noite.em = Math.max(dormir, acordou + 60 * MIN); return noite; }
  if (dormir - acordou <= (b + 30) * MIN) return noite;
  var f = j.n[1] > 1 ? Math.min(1, n / (j.n[1] - 1)) : 0, de = acordou + (a + (b - a) * .35 * f) * MIN, ate = acordou + (a + (b - a) * (.6 + .4 * f)) * MIN, d = j.d, curta = false;
  if ((de + ate) / 2 + (d + a) * MIN > dormir || n >= j.n[1]) { curta = true; d = Math.min(d, 30); de = acordou + a * MIN; ate = acordou + (a + (b - a) * .4) * MIN; }
  var cedo = acordou + (b + 30) * MIN; // outra soneca atrasaria demais a noite: melhor dormir mais cedo
  if ((de + ate) / 2 + (d + a) * MIN > dormir + 30 * MIN && dormir - cedo <= 100 * MIN) { noite.em = arred(cedo); noite.cedo = 1; return noite; }
  return { tipo: "d", de: arred(de), ate: arred(ate), d: d, curta: curta };
}
function estadoSono(agora) {
  var m = idadeMeses(), l = lerSono(), hj = diaSono(agora), dia = l.filter(function (x) { return diaSono(x.t) === hj; }), ult = l[l.length - 1] || null, dormir = dormirEm(agora, horaDormir(m));
  var i = dia.map(function (x) { return x.k; }).indexOf("a"), e = { m: m, j: janelaDe(m), dia: dia, ult: ult, dormir: dormir, n: 0, soma: 0, sonecas: [] };
  if (i < 0) { e.fase = "manha"; return e; }
  e.acordou = dia[i].t;
  dia.slice(i).forEach(function (x, k, v) { if (x.k === "d") { var fim = v[k + 1]; e.n++; e.sonecas.push([x.t, fim ? fim.t : null]); if (fim) e.soma += (fim.t - x.t) / MIN; } });
  var u = dia[dia.length - 1]; e.pulou = dia.some(function (x) { return x.k === "s"; });
  if (u.k === "n") { e.fase = "noite"; return e; }
  if (u.k === "d") { e.fase = "soneca"; e.desde = u.t; }
  else { e.fase = "acordado"; e.desde = dia.filter(function (x) { return x.k === "a"; }).pop().t; e.prox = preverSono(m, e.desde, e.n, dormir, e.pulou); }
  return e;
}
/* o resto do dia, soneca por soneca, até a noite */
function previsaoDia(e, agora) {
  var r = [], t, n = e.n, g = 0;
  if (e.fase === "acordado") t = e.desde; else if (e.fase === "soneca") { t = Math.max(agora, e.desde + e.j.d * MIN); r.push({ t: "Acorda", em: "por volta de " + hhmm(arred(t)) }); } else return r;
  while (g++ < 9) {
    var x = preverSono(e.m, t, n, e.dormir, e.pulou);
    if (x.tipo === "n") { r.push({ t: "Dormir à noite", em: "por volta de " + hhmm(x.em), noite: 1 }); break; }
    n++; r.push({ t: n + "ª soneca" + (x.curta ? " (curtinha)" : ""), em: "entre " + hhmm(x.de) + " e " + hhmm(x.ate) }); t = (x.de + x.ate) / 2 + x.d * MIN;
  }
  return r;
}
function faltaTxt(ms) { var d = Math.round((ms - Date.now()) / MIN); return d > 0 ? "Faltam " + durTxt(d) : d > -10 ? "É agora" : "Já passou " + durTxt(-d); }
function horaCampo(rot) { return '<div class="sonohora"><label for="sonoHora">' + rot + '</label><input id="sonoHora" type="time" value="' + hhmm(Date.now()) + '"></div>'; }
function xbtn(acao, txt, cls, icone) { return '<button class="' + (cls || "btn") + '" type="button" data-x="' + acao + '">' + (icone ? ic(icone) : "") + txt + '</button>'; }
function cardSono(inicio) {
  var ag = Date.now(), e = estadoSono(ag), nm = nomeBebe(), h = "", link = inicio ? '<button class="link" type="button" data-ir="cuidados:sonecas">Ver o dia</button>' : "";
  if (e.fase === "manha") {
    h = '<h2>Que horas ' + nm + ' acordou hoje?</h2><p>' + (e.ult && e.ult.k === "n" ? 'Dormiu às ' + hhmm(e.ult.t) + '. ' : '') + (e.m < 60 ? 'Coloque a hora e o app diz quando deve ser a próxima soneca.' : 'Nessa idade a soneca já não é comum. O app acompanha a noite de sono.') + '</p>' + horaCampo("Acordou às") + xbtn("sono:a", "Salvar hora em que acordou", "btn", "i-sun");
  } else if (e.fase === "acordado") {
    var x = e.prox, noite = x.tipo === "n";
    h = '<span class="eyebrow">' + (noite ? "Próximo sono: a noite" : x.curta ? "Próxima soneca, curtinha" : "Próxima soneca") + '</span><p class="sonobig">' + (noite ? hhmm(x.em) : hhmm(x.de) + ' <small>até</small> ' + hhmm(x.ate)) + '</p>' +
      '<p><b data-falta="' + (noite ? x.em : x.de) + '">' + faltaTxt(noite ? x.em : x.de) + '</b>. Acordou às ' + hhmm(e.desde) + '.' + (x.curta ? ' Até 30 minutos, para não atrasar a noite.' : '') + (x.cedo ? ' Hoje vale dormir mais cedo.' : '') + (noite && e.m < 60 ? ' Comece a rotina uns 30 minutos antes: banho, luz baixa e colo.' : '') + '</p>' + horaCampo("Dormiu às") +
      '<div class="sonobts">' + (noite ? xbtn("sono:n", "Dormiu à noite", "btn", "i-moon") + (e.m < 60 && !e.pulou ? xbtn("sono:d", "Foi só soneca", "btn ghost") : "") : xbtn("sono:d", "Dormiu", "btn", "i-moon") + xbtn("sono:n", "Já é a noite", "btn ghost")) + '</div>' + (!noite && !inicio && e.m >= 12 ? xbtn("sono:s", "Hoje não vai mais tirar soneca", "pill") : "");
  } else if (e.fase === "soneca") {
    h = '<span class="eyebrow">Dormindo agora</span><p class="sonobig">' + hhmm(e.desde) + '</p><p>' + e.n + 'ª soneca de hoje, há <b data-ha="' + e.desde + '">' + durTxt((ag - e.desde) / MIN) + '</b>. Quando acordar, coloque a hora para ver o próximo sono.</p>' + horaCampo("Acordou às") + '<div class="sonobts">' + xbtn("sono:a", "Acordou", "btn", "i-sun") + xbtn("sono:virou", "Virou a noite", "btn ghost") + '</div>';
  } else {
    h = '<span class="eyebrow">Boa noite</span><p class="sonobig">' + hhmm(e.ult.t) + '</p><p>' + nm + ' dormiu nesse horário. Se acordar de madrugada, não precisa anotar. De manhã, coloque a hora em que acordou.</p>';
  }
  return '<section class="sonocard ' + e.fase + '">' + (inicio ? '<header><b>' + ic("i-moon") + 'Sono de hoje</b>' + link + '</header>' : '') + h + '<p class="err" id="sonoErr" role="alert" hidden></p></section>';
}
var SONO_K = { a: ["Acordou", "i-sun"], d: ["Dormiu a soneca", "i-moon"], n: ["Dormiu à noite", "i-moon"], s: ["Sem mais soneca hoje", "i-x"] };
function viewSonecas() {
  var ag = Date.now(), e = estadoSono(ag), pv = previsaoDia(e, ag), h = cardSono(false);
  if (pv.length) h += '<section class="block"><h2>O resto do dia</h2><ol class="linhasono">' + pv.map(function (x) { return '<li' + (x.noite ? ' class="noite"' : '') + '><b>' + x.t + '</b><span>' + x.em + '</span></li>'; }).join("") + '</ol><p class="dica">É uma previsão. Ela se corrige cada vez que você anota um horário.</p></section>';
  if (e.dia.length) h += '<section class="block"><header><h2>Anotado hoje</h2></header><div class="linhas">' + e.dia.map(function (x) { return '<div class="sonoreg"><span class="li">' + ic(SONO_K[x.k][1]) + '</span><b>' + SONO_K[x.k][0] + '</b>' + (x.k === "s" ? "" : '<time>' + hhmm(x.t) + '</time>') + (x.k === "s" ? "" : xbtn("sonoed:" + x.t, "Corrigir", "pill")) + '</div>'; }).join("") + '</div>' +
    (e.soma ? '<p class="muted" style="margin:0">' + e.sonecas.length + (e.sonecas.length === 1 ? ' soneca' : ' sonecas') + ', ' + durTxt(e.soma) + ' dormindo de dia.</p>' : '') + xbtn("sonodes", "Desfazer o último", "pill", "i-back") + '</section>';
  h += '<section class="block"><h2>Para a idade ' + (e.m < 60 ? 'dela' : 'de agora') + '</h2><div class="facts">' + (e.m < 60 ? fact("i-sun", "Tempo acordada", durTxt(e.j.j[0]) + " a " + durTxt(e.j.j[1]) + " entre um sono e outro.") + fact("i-moon", "Sonecas por dia", e.j.n[0] === e.j.n[1] ? (e.j.n[0] === 1 ? "1 soneca." : e.j.n[0] + " sonecas.") : (e.j.n[0] ? e.j.n[0] + " a " + e.j.n[1] + " sonecas." : "Nenhuma ou 1 soneca, de até 1 hora.")) : "") + fact("i-clock", "Total em 24 horas", e.j.tot + ", somando noite" + (e.m < 60 ? " e sonecas." : ".")) + '</div>' +
    '<div class="field"><label for="sonoDormir">Hora de dormir à noite aqui em casa</label><input id="sonoDormir" type="time" value="' + horaDormir(e.m) + '"><small>As sonecas são calculadas para chegar bem nesse horário.</small></div></section>';
  h += historicoSono(ag);
  return h + '<p class="note"><b>Olhe os sinais dela primeiro:</b> esfregar os olhos, bocejar, ficar parada ou irritada. Os horários são uma média para a idade, não uma regra. O app não toca alarme quando está fechado. Se ronca, engasga dormindo ou está difícil de acordar, fale com o pediatra.</p>' + linhaGuiaSono();
}
function linhaGuiaSono() { return '<div class="linhas">' + linha('data-guia="cuidados:sono"', "i-moon", "Sono seguro", "De barriga para cima e berço vazio") + '</div>'; }
function historicoSono(agora) {
  var l = lerSono(), dias = {}, hj = diaSono(agora);
  l.forEach(function (x, i) {
    var k = diaSono(x.t), d = dias[k] = dias[k] || { n: 0, s: 0 }, fim = l[i + 1];
    if (x.k === "a" && !d.a) { d.a = x.t; var ant = l[i - 1]; if (ant && ant.k === "n" && x.t - ant.t < 16 * 60 * MIN) d.noite = (x.t - ant.t) / MIN; }
    if (x.k === "d" && fim && fim.k === "a") { d.n++; d.s += (fim.t - x.t) / MIN; }
    if (x.k === "n") d.d = x.t;
  });
  var ks = Object.keys(dias).filter(function (k) { return k !== hj; }).sort().reverse().slice(0, 7); if (!ks.length) return "";
  return '<section class="block"><h2>Últimos dias</h2><div class="linhas">' + ks.map(function (k) { var d = dias[k]; return '<div class="sonodia"><b>' + dataBR(k).slice(0, 5) + '</b><span>' + [d.a ? "acordou " + hhmm(d.a) : "", d.n + (d.n === 1 ? " soneca" : " sonecas") + (d.s ? " (" + durTxt(d.s) + ")" : ""), d.d ? "dormiu " + hhmm(d.d) : "", d.noite ? "noite anterior: " + durTxt(d.noite) : ""].filter(Boolean).join(" · ") + '</span></div>'; }).join("") + '</div></section>';
}
/* transforma "HH:MM" no momento mais recente com essa hora */
function momento(v) { var p = /^(\d+):(\d+)/.exec(v || ""); if (!p) return null; var d = new Date(); d.setHours(+p[1], +p[2], 0, 0); if (d.getTime() > Date.now() + MIN) d.setDate(d.getDate() - 1); return d.getTime(); }
function erroSono(t) { var x = document.getElementById("sonoErr"); if (x) { x.hidden = false; x.textContent = t; } }
function anotarSono(k) {
  var campo = document.getElementById("sonoHora"), t = momento(campo && campo.value), l = lerSono(), u = l[l.length - 1], e = estadoSono(Date.now());
  if (k === "s") { l.push({ t: Math.max(Date.now(), (u ? u.t : 0) + 1), k: "s" }); gravarSono(l); return keepRender(); }
  if (!t) return erroSono("Coloque a hora.");
  if (u && u.k === "s" && t <= u.t) { u.t = e.desde + 1; } // "sem soneca" não tem hora própria
  if (u && t <= u.t) return erroSono("Esse horário é antes do último que você anotou (" + hhmm(u.t) + "). Confira ou use Corrigir.");
  if (e.fase === "manha" && k === "a") {
    if (diaSono(t) !== diaSono(Date.now())) return erroSono("Antes das 4 da manhã ainda conta como noite. Anote quando o dia começar.");
    if (u && u.k === "d" && new Date(u.t).getHours() >= 17) u.k = "n"; // esqueceu de marcar que era a noite
  }
  l.push({ t: t, k: k }); gravarSono(l); keepRender();
}
function corrigirSono(t) {
  var l = lerSono(), i = l.map(function (x) { return x.t; }).indexOf(+t), x = l[i]; if (!x) return;
  modal.innerHTML = '<form class="card" id="sonoForm"><h2>Corrigir horário</h2><div class="field"><label for="sonoNovo">' + SONO_K[x.k][0] + ' às</label><input id="sonoNovo" type="time" value="' + hhmm(x.t) + '" required></div><p class="err" id="sonoErr2" role="alert" hidden></p><div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  modal.hidden = false;
  document.getElementById("sonoForm").addEventListener("submit", function (ev) {
    ev.preventDefault(); var p = document.getElementById("sonoNovo").value.split(":"), d = new Date(x.t); d.setHours(+p[0], +p[1], 0, 0); var n = d.getTime();
    if ((l[i - 1] && n <= l[i - 1].t) || (l[i + 1] && n >= l[i + 1].t) || n > Date.now() + MIN || diaSono(n) !== diaSono(x.t)) { var er = document.getElementById("sonoErr2"); er.hidden = false; er.textContent = "Esse horário não encaixa entre os outros que você anotou."; return; }
    x.t = n; gravarSono(l); modal.hidden = true; keepRender();
  });
}
setInterval(function () { // atualiza só os textos, sem mexer no que a mãe está digitando
  document.querySelectorAll("[data-falta]").forEach(function (x) { x.textContent = faltaTxt(+x.dataset.falta); });
  document.querySelectorAll("[data-ha]").forEach(function (x) { x.textContent = durTxt((Date.now() - x.dataset.ha) / MIN); });
}, 30000);
