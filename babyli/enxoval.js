/* BabyLi: enxoval. Lista para comprar, com o que já tem, itens próprios e envio para a família.
   As quantidades são uma sugestão prática (não existe lista oficial). "O que não precisa" segue as orientações de sono seguro e segurança da Sociedade Brasileira de Pediatria. */
var ENXOVAL = [ // [id, item, quantidade, dica, pode esperar?]
  ["roupas", "Roupas (RN e P)", [["bodyc", "Body de manga curta", "6", "Compre mais P do que RN: o RN serve por poucas semanas."], ["bodyl", "Body de manga longa", "4 a 6", "No calor, leve menos. No frio, leve mais."], ["macacao", "Macacão com abertura na frente", "6", "Botão ou zíper na frente facilita a troca."], ["calca", "Calça ou mijão", "6", "Com elástico macio, que não aperta a barriga."], ["casaco", "Casaquinho", "2 a 3", "Sem capuz de cordão."], ["meia", "Meias", "6 pares", ""], ["touca", "Touca", "2", "Para sair no frio. Não use para dormir."], ["saida", "Roupa da saída da maternidade", "1", ""]]],
  ["dormir", "Dormir", [["berco", "Berço com selo do Inmetro", "1", "Mini berço também serve no começo."], ["colchao", "Colchão firme, do tamanho exato", "1", "Sem folga entre o colchão e a grade."], ["lencol", "Lençol com elástico", "3 a 4", ""], ["capa", "Capa impermeável para o colchão", "2", ""], ["manta", "Manta leve", "2 a 3", "Para o colo e o passeio. Não deixe solta no berço."], ["saco", "Saco de dormir para bebê", "1 a 2", "Aquece sem coberta solta.", 1]]],
  ["higiene", "Fraldas e higiene", [["frn", "Fralda descartável RN", "1 a 2 pacotes", "Não estoque: o bebê cresce rápido."], ["fp", "Fralda descartável P", "3 a 4 pacotes", "No começo, são de 8 a 10 trocas por dia."], ["pano", "Fralda de pano", "10", "Serve para tudo: ombro, colo e banho."], ["algodao", "Algodão", "2 pacotes", "Com água morna, limpa bem o recém-nascido."], ["pomada", "Pomada para assadura", "1", ""], ["sabonete", "Sabonete líquido neutro para bebê", "1", "Serve para o corpo e o cabelo."], ["toalha", "Toalha com capuz", "3", ""], ["banheira", "Banheira", "1", ""], ["trocador", "Trocador", "1", "Na cama ou na cômoda, sempre com uma mão no bebê."], ["alcool", "Álcool 70% e gaze para o umbigo", "1", "Use como a maternidade orientar."], ["termo", "Termômetro digital", "1", ""], ["lixa", "Lixa ou tesourinha sem ponta", "1", ""]]],
  ["mamar", "Amamentação", [["sutia", "Sutiã de amamentação", "3", "Compre no fim da gravidez, já no tamanho certo."], ["paninho", "Paninho de boca", "6", ""], ["absseio", "Absorvente para os seios", "1 caixa", ""], ["almofada", "Almofada de amamentação", "1", "Ajuda, mas um travesseiro comum resolve. Nunca para o bebê dormir.", 1]]],
  ["passeio", "Passeio", [["conforto", "Bebê conforto com selo do Inmetro", "1", "Obrigatório no carro desde a saída da maternidade, virado para trás."], ["bolsa", "Bolsa para as coisas do bebê", "1", ""], ["carrinho", "Carrinho", "1", "Que deite totalmente para o recém-nascido.", 1], ["sling", "Sling ou canguru", "1", "Rosto sempre à vista e nariz livre.", 1]]],
  ["casa", "Casa", [["cesto", "Cesto de roupa suja", "1", ""], ["lixo", "Lixeira com tampa", "1", ""], ["luz", "Luz noturna fraca", "1", "Para mamar e trocar de madrugada."], ["sabao", "Sabão neutro para as roupas", "1", "Lave tudo antes de usar."]]]
];
var ENX_NAO = [["Protetor de berço, travesseiro, ninho e bichinho no berço", "Podem sufocar. O berço seguro é vazio."], ["Andador", "Causa quedas e não ajuda a andar."], ["Talco", "O pó pode ir para o pulmão."], ["Colar de âmbar", "Risco de enforcar e engasgar."], ["Mamadeira e chupeta por garantia", "Podem atrapalhar a amamentação. Compre só se precisar e a equipe orientar."], ["Muita roupa RN", "Perde em poucas semanas."]];
function enxMarc() { return load("genxoval", {}); }
function enxTodos() { var e = load("genxmeus", []), l = []; ENXOVAL.forEach(function (g) { g[2].forEach(function (x) { l.push({ id: x[0], g: g[0], n: x[1], q: x[2], d: x[3], op: x[4] }); }); }); return l.concat(e.map(function (x) { return { id: x.id, g: "meus", n: x.n, q: x.q || "", d: "", meu: 1 }; })); }
function enxConta() { var m = enxMarc(), l = enxTodos().filter(function (x) { return !x.op; }); return { tem: l.filter(function (x) { return m[x.id]; }).length, tot: l.length }; }
function enxLinha(x, m) {
  return '<div class="enxr"><label class="vrow"><input type="checkbox" data-enx="' + x.id + '"' + (m[x.id] ? ' checked' : '') + '><span><b>' + esc(x.n) + '</b>' + (x.q ? ' <span class="enxq">' + esc(x.q) + '</span>' : '') + (x.d ? '<small>' + x.d + '</small>' : '') + (x.op ? '<span class="tag age">Pode esperar</span>' : '') + '</span></label>' + (x.meu ? '<button class="iconbtn" type="button" data-x="enxdel:' + x.id + '" aria-label="Tirar ' + esc(x.n) + ' da lista">' + ic("i-x") + '</button>' : '') + '</div>';
}
function linhaEnxoval() { var c = enxConta(); return linha('data-x="pg:enxoval"', "i-check", "Enxoval", c.tem ? c.tem + " de " + c.tot + " itens separados" : "Lista do que comprar, para marcar"); }
function viewEnxoval() {
  var m = enxMarc(), f = ui.enxF || "tudo", todos = enxTodos(), c = enxConta(), falta = todos.filter(function (x) { return !m[x.id]; }).length, h;
  h = '<section class="hero gest"><div class="big"><b>' + c.tem + '</b><span>de ' + c.tot + ' itens básicos<small>já separados</small></span></div><div class="bar" role="img" aria-label="' + Math.round(c.tem / c.tot * 100) + '% do enxoval pronto"><i style="width:' + c.tem / c.tot * 100 + '%"></i></div><p>' + (c.tem === c.tot ? 'O básico está completo!' : 'Dá para ir aos poucos. Bebê precisa de menos coisa do que parece.') + '</p></section>';
  h += seg("O que ver", [["tudo", "Tudo", todos.length], ["falta", "Falta comprar", falta], ["tenho", "Já tenho", todos.length - falta]], f, "data-enxf");
  var grupos = ENXOVAL.map(function (g) { return [g[0], g[1]]; }).concat([["meus", "Meus itens"]]), algum = false;
  grupos.forEach(function (g) {
    var l = todos.filter(function (x) { return x.g === g[0]; }), v = l.filter(function (x) { return f === "tudo" || (f === "tenho") === !!m[x.id]; }); if (!v.length) return; algum = true;
    var t = l.filter(function (x) { return m[x.id]; }).length;
    h += '<section class="vgroup"><header><b>' + g[1] + '</b><span class="tag ' + (t === l.length ? 'ok' : 'age') + '">' + t + ' de ' + l.length + '</span></header>' + v.map(function (x) { return enxLinha(x, m); }).join("") + '</section>';
  });
  if (!algum) h += '<p class="empty">' + (f === "tenho" ? "Marque aqui o que você já comprou ou ganhou." : "Não falta nada. Tudo pronto!") + '</p>';
  h += '<form id="enxForm" class="enxadd"><div class="field"><label for="enxN">Colocar outro item</label><input id="enxN" type="text" maxlength="60" required autocomplete="off" placeholder="Ex.: cômoda, poltrona"></div><button class="btn" type="submit">Adicionar</button></form>';
  h += '<section class="mesv"><div><b>Chá de bebê ou presente?</b><p class="muted" style="margin:4px 0 0">Mande para a família a lista do que ainda falta.</p></div>' + xbtn("enxenvia", "Enviar lista", "btn") + '</section><p class="muted" id="enxMsg" role="status" style="margin:0"></p>';
  h += '<section class="block"><h2>Não precisa comprar</h2><div class="rules">' + ENX_NAO.map(function (x) { return '<div class="rule"><b>' + x[0] + '</b><small>' + x[1] + '</small></div>'; }).join("") + '</div></section>';
  h += '<button class="btn ghost" type="button" data-guia="gravidez:gmala">Ver a mala da maternidade</button>';
  return h + '<p class="fonte">As quantidades são uma sugestão para as primeiras semanas, lavando roupa a cada 2 ou 3 dias. Mude conforme o clima e o que você ganhar. Está difícil comprar? A Caderneta da Gestante orienta procurar o posto de saúde: a equipe indica quem pode ajudar.</p>';
}
function enxTexto() {
  var m = enxMarc(), t = "Lista do enxoval" + (perfil.nome ? " de " + perfil.nome : "") + " (o que ainda falta)\n", l = enxTodos().filter(function (x) { return !m[x.id]; });
  ENXOVAL.map(function (g) { return [g[0], g[1]]; }).concat([["meus", "Outros"]]).forEach(function (g) { var v = l.filter(function (x) { return x.g === g[0]; }); if (v.length) t += "\n" + g[1] + "\n" + v.map(function (x) { return "- " + x.n + (x.q ? " (" + x.q + ")" : ""); }).join("\n") + "\n"; });
  return l.length ? t : "";
}
function enxEnviar() {
  var t = enxTexto(), msg = function (x) { var e = document.getElementById("enxMsg"); if (e) e.textContent = x; };
  if (!t) return msg("Não falta nada na lista.");
  var copia = function () { var mao = function () { modal.innerHTML = '<div class="card"><h2>Copie a lista</h2><div class="field"><label for="enxTx">Segure no texto e toque em copiar</label><textarea id="enxTx" rows="10" readonly>' + esc(t) + '</textarea></div><button class="btn" type="button" data-cancel>Pronto</button></div>'; modal.hidden = false; }; try { navigator.clipboard.writeText(t).then(function () { msg("Lista copiada. Agora é só colar no WhatsApp."); }, mao); } catch (e) { mao(); } };
  if (navigator.share) navigator.share({ text: t }).catch(function (e) { if (!e || e.name !== "AbortError") copia(); }); else copia();
}
document.addEventListener("change", function (e) { var id = (e.target.dataset || {}).enx; if (!id) return; var m = enxMarc(); if (e.target.checked) m[id] = 1; else delete m[id]; save("genxoval", m); keepRender(); });
document.addEventListener("submit", function (e) {
  if (e.target.id !== "enxForm") return; e.preventDefault(); var n = document.getElementById("enxN").value.trim(); if (!n) return;
  var l = load("genxmeus", []); l.push({ id: "m" + Date.now(), n: n }); save("genxmeus", l); if (ui.enxF === "tenho") ui.enxF = "tudo"; keepRender();
});
document.addEventListener("click", function (e) {
  var s = e.target.closest("[data-enxf]"); if (s) { ui.enxF = s.dataset.enxf; return keepRender(); }
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":");
  if (p[0] === "enxenvia") enxEnviar();
  else if (p[0] === "enxdel") { var m = enxMarc(); delete m[p[1]]; save("genxoval", m); save("genxmeus", load("genxmeus", []).filter(function (x) { return x.id !== p[1]; })); keepRender(); }
});
