/* BabyLi: brinquedos por idade, o que pode e o que não pode.
   Fonte: Guia SBP "Segurança na escolha de brinquedos" (Sociedade Brasileira de Pediatria, dezembro de 2026) e SBP, "Andador: perigoso e desnecessário".
   As fotos são do Wikimedia Commons, com licença livre; autor e licença de cada uma estão em BRINQ_CREDITOS (brinqfotos.js). */
var FAIXAS_B = [
  { id: 0, ate: 3, n: "0 a 3 meses", d: "Nesta fase, o melhor brinquedo é você: conversar, cantar, sorrir e fazer caretas.", f: ["De bruços sobre um tapete firme, só acordada e com você do lado.", "Movimentos leves de bicicleta com as perninhas, sem forçar.", "Passar um brinquedo colorido devagar para ela seguir com os olhos."] },
  { id: 3, ate: 6, n: "3 a 6 meses", d: "Ela começa a esticar a mão, pegar e rolar.", f: ["Mudar o brinquedo de lugar para ela procurar.", "Responder aos sons que ela faz.", "Parar quando ela der sinal de cansaço."] },
  { id: 6, ate: 9, n: "6 a 9 meses", d: "Tudo vai para a mão e para a boca. Ela descobre que mexer faz acontecer.", f: ["Deixar o brinquedo um pouco longe para ela ir buscar.", "Potes e panos de texturas diferentes, sempre com você junto."] },
  { id: 9, ate: 12, n: "9 a 12 meses", d: "Ela passa objetos de uma mão para a outra, imita e procura o que sumiu.", f: ["Brincar de “achou!”.", "Dar tchau, bater palmas e imitar animais.", "Cantar com pausas e pedir coisas simples, como “me dá a bola”."] },
  { id: 12, ate: 18, n: "1 ano", d: "Encaixar, empilhar, empurrar e encher potes é a grande diversão.", f: ["Andar descalça na grama, na areia ou na terra.", "Encher e esvaziar potes.", "Rolar uma bola grande no chão."] },
  { id: 18, ate: 36, n: "1 ano e meio a 3 anos", d: "Começa o faz de conta e o desenho.", f: ["Rolar e chutar bola.", "Esconder um objeto para ela achar.", "Ajudar em tarefas simples da casa."] },
  { id: 36, ate: 48, n: "3 anos", d: "Mais equilíbrio, imaginação e brincadeira com outras crianças.", f: ["Cabana com lençol, com adulto por perto.", "Caça ao tesouro por cor e forma.", "“Comidinha” com terra e folhas."] },
  { id: 48, ate: 72, n: "4 e 5 anos", d: "Já entende regras simples e adora desafios com o corpo.", f: ["Esconde-esconde, pega-pega, amarelinha e estátua.", "Colagem, dobradura e pintura.", "Jardinagem e passeio na natureza."] },
  { id: 72, ate: 999, n: "6 a 8 anos", d: "Raciocínio, estratégia e brincadeira em grupo.", f: ["Queimada, bandeirinha e amarelinha.", "Pular corda cantando.", "Observar insetos e plantas com lupa."] }
];
/* id, nome, de (meses), até (meses), para que serve, cuidado */
var BRINQ = [
  ["tapete", "Tapete de atividades", 0, 12, "Bom para ficar de bruços, se esticar e olhar as cores.", "Coloque no chão firme, com ela acordada e você do lado. Não serve para dormir."],
  ["bola", "Bola macia", 0, 99, "Pegar, rolar, chutar e jogar. Serve para todas as idades.", "Até 3 anos, só bola grande, que não passe num rolo de papel higiênico."],
  ["chocalho", "Chocalho leve", 4, 12, "Ela balança e descobre que faz barulho.", "Tem que ser inteiro, leve e sem peça que solte. Confira se não rachou."],
  ["mordedor", "Mordedor", 4, 18, "Alivia a vontade de morder e ensina a segurar.", "Lave todo dia. Não use cordão para prender no pescoço."],
  ["livropano", "Livro de pano", 4, 18, "Texturas e figuras para ver, amassar e até morder.", "Lave e veja se nenhuma parte está descosturando."],
  ["espelho", "Espelho inquebrável", 3, 18, "Ela adora ver o próprio rosto e as suas caretas.", "Só o de brinquedo, que não quebra. Nunca espelho de vidro."],
  ["mobile", "Móbile", 3, 6, "Dá para olhar e acompanhar o movimento.", "Bem preso e fora do alcance das mãos. Tire quando ela começar a se sentar ou a alcançar."],
  ["blocos", "Blocos e cubos", 6, 99, "Empilhar, derrubar e construir.", "Até 3 anos, blocos grandes. Para bebê, os macios."],
  ["argolas", "Torre de argolas", 9, 36, "Treina encaixar e perceber os tamanhos.", "Argolas grandes e base firme."],
  ["labirinto", "Labirinto de contas presas", 9, 36, "As contas correm no arame e treinam os dedinhos.", "As contas não podem soltar de jeito nenhum."],
  ["empurrar", "Carrinho de empurrar", 9, 24, "Apoia quem já fica em pé e está aprendendo a andar.", "Tem que ser pesado e estável, para não virar. Não é a mesma coisa que andador."],
  ["copos", "Copos de empilhar", 12, 36, "Empilhar, encaixar, encher e esvaziar.", "Sem peças que caibam num rolo de papel higiênico."],
  ["encaixe", "Caixa de encaixar formas", 12, 36, "Ensina formas, cores e a tentar de novo.", "Peças grandes."],
  ["pinos", "Quebra-cabeça com pinos", 12, 36, "Primeiro quebra-cabeça: pegar pelo pino e encaixar.", "Veja se os pinos estão bem colados."],
  ["xilofone", "Instrumentos musicais", 12, 72, "Ritmo, som e coordenação.", "Evite os de som muito alto, que fazem mal ao ouvido."],
  ["livrocartao", "Livro cartonado", 9, 48, "Ver figuras, abrir abas e ouvir você contar.", "Folhas grossas, sem cantos pontudos."],
  ["boneca", "Boneca ou boneco", 12, 99, "Cuidar, dar comida e colocar para dormir: é o faz de conta.", "Até 3 anos, sem botões, olhos ou sapatinhos que soltem."],
  ["panelinhas", "Panelinhas e cozinha", 12, 84, "Imitar o que você faz em casa.", "Cuidado com comidinhas de brinquedo pequenas ou com cheiro de comida."],
  ["carrinho", "Carrinho", 12, 99, "Empurrar, estacionar e inventar histórias.", "Até 3 anos, com rodas que não saem."],
  ["baldinho", "Balde e pá", 12, 84, "Areia, terra e água: encher, esvaziar e cavar.", "Perto de água, mesmo em balde, fique ao alcance da mão."],
  ["giz", "Giz grosso", 18, 99, "Os primeiros rabiscos, no papel, na lousa ou na calçada.", "Que seja atóxico e grosso."],
  ["tinta", "Tinta lavável", 18, 99, "Pintar com os dedos e misturar cores.", "Só tinta atóxica, para a idade dela, e com você junto."],
  ["massinha", "Massinha", 18, 99, "Amassar e enrolar fortalece as mãos.", "Veja a idade e a validade na embalagem. Não deixe comer."],
  ["duplo", "Blocos grandes de montar", 18, 60, "Montar e desmontar com peças grandes.", "Não misture com as peças pequenas dos mais velhos."],
  ["fantoche", "Fantoche", 18, 84, "Ajuda a falar, contar histórias e mostrar sentimentos.", "Sem peças pequenas coladas."],
  ["equilibrio", "Bicicleta de equilíbrio", 18, 60, "Sem pedal: ela empurra com os pés e aprende a se equilibrar.", "Capacete sempre, longe de rua, escada e piscina."],
  ["triciclo", "Triciclo", 36, 60, "Pedalar e fazer curvas.", "Capacete sempre e um adulto por perto."],
  ["lapis", "Lápis e pincel grossos", 36, 99, "Desenhar, pintar e usar tesoura sem ponta.", "Guarde longe dos irmãos menores."],
  ["quebracabeca", "Quebra-cabeça de peças", 36, 99, "Aos 3 anos, de 20 a 40 peças. Aos 4 e 5, de 20 a 60.", "Peças pequenas: longe de quem tem menos de 3 anos."],
  ["memoria", "Jogo da memória", 36, 99, "Atenção, memória e esperar a vez.", "Comece com poucos pares."],
  ["fantasia", "Fantasia", 36, 99, "Ser super-herói, médica ou bicho.", "Sem cordões compridos no pescoço."],
  ["lego", "Blocos pequenos de montar", 48, 99, "Construir com mais detalhes.", "Só depois de 3 anos, seguindo a idade da caixa, e longe do bebê."],
  ["tabuleiro", "Jogo de tabuleiro", 48, 99, "Regras, contas, esperar a vez e saber perder.", "Peças e dados longe de menores de 3 anos."],
  ["tangram", "Tangram", 48, 99, "Formar figuras com sete peças.", "Peças longe de menores de 3 anos."],
  ["patinete", "Patinete", 48, 99, "Equilíbrio e muita energia gasta.", "Capacete, joelheira e cotoveleira. Longe da rua."],
  ["bicicleta", "Bicicleta", 48, 99, "Equilíbrio, força e liberdade.", "Capacete sempre. Confira o freio e a buzina."],
  ["bambole", "Bambolê", 48, 99, "Rodar, pular dentro e fazer circuitos.", "Em lugar aberto, sem móveis perto."],
  ["corda", "Corda de pular", 48, 99, "Pular sozinha ou em grupo.", "Com adulto por perto. Nunca no pescoço, e guardada depois do uso."],
  ["ciencia", "Lupa e experiências", 72, 99, "Observar insetos e plantas e fazer experiências.", "Siga a idade do kit e ajude nas experiências."]
];
/* id, nome, até que idade evitar (meses; 999 = nunca), por quê, o que fazer */
var BRINQ_NAO = [
  ["andador", "Andador", 999, "Não ajuda a andar e é um dos produtos que mais machucam bebês: quedas, principalmente em escada, queimaduras e afogamento.", "Troque por chão firme e, quando já ficar em pé, carrinho de empurrar pesado e estável."],
  ["ambar", "Colar de âmbar", 999, "Pode enforcar. Se arrebentar, as contas causam engasgo. E não há prova de que alivie os dentes.", "Use um mordedor."],
  ["laser", "Caneta de laser", 999, "A luz pode machucar o fundo do olho e atrapalhar a visão.", "Nunca deixe criança brincar com laser."],
  ["pilha", "Pilha tipo botão solta", 999, "Se engolir, causa lesão grave em poucas horas.", "Só brinquedo com a tampa da pilha bem fechada, de preferência com parafuso."],
  ["imas", "Ímãs pequenos", 999, "Engolidos, causam lesões graves em poucas horas.", "Tire de casa ou guarde trancado."],
  ["dardo", "Armas de dardo e flechas", 999, "Projéteis, pontas e bordas afiadas machucam, principalmente os olhos.", "Prefira bola e jogos de acertar com bola macia."],
  ["gel", "Bolinhas de gel que crescem na água", 999, "Engolidas, continuam crescendo e podem entupir o intestino.", "Não tenha em casa com criança pequena."],
  ["slime", "Slime caseiro com bórax", 999, "O bórax irrita a pele e pode intoxicar.", "Se for usar slime, compre um regularizado e para a idade."],
  ["balao", "Balão de borracha", 999, "O pedaço do balão estourado pode ser aspirado e sufocar.", "Só com adulto do lado. Estourou, recolha na hora."],
  ["gude", "Bolinha de gude e peças pequenas", 36, "Tudo que passa num rolo de papel higiênico pode engasgar.", "Faça o teste do rolo com cada peça."],
  ["eletrico", "Brinquedo elétrico que esquenta", 96, "Forninho, ferro e parecidos podem queimar.", "Só depois dos 8 anos, com adulto."],
  ["trampolim", "Cama elástica", 999, "Queda, batida e fratura, mesmo com rede de proteção.", "Se for usar: adulto olhando e uma criança por vez."],
  ["boia", "Boia de braço sozinha", 999, "Não segura a criança com segurança nem substitui um adulto.", "Na água, adulto ao alcance da mão, sempre."]
];
var REGRAS_B = [["Selo do Inmetro", "Todo brinquedo vendido no Brasil precisa ter."], ["Idade na caixa", "É sobre segurança, não sobre inteligência."], ["Teste do rolo", "Até 3 anos, nada que passe num rolo de papel higiênico."], ["Cordão curto", "Nada com corda, tira ou corrente de mais de 15 cm."], ["Irmãos", "Brinquedo do mais velho fica fora do alcance do bebê."], ["Sempre inteiro", "Soltou peça, rasgou ou a pilha ficou à mostra: conserte ou jogue fora."]];
function faixaB(m) { var r = FAIXAS_B[0]; FAIXAS_B.forEach(function (f) { if (m >= f.id) r = f; }); return r; }
function brinqDa(f) { return BRINQ.filter(function (b) { return b[2] < f.ate && (b[3] >= 99 || b[3] > f.id); }).sort(function (a, b) { return b[2] - a[2]; }); }
function brinqNao(f) { return BRINQ_NAO.filter(function (b) { return b[2] > f.id; }); }
function fotoB(id) { var c = window.BRINQ_CREDITOS && BRINQ_CREDITOS[id]; if (!c) return ""; return (window.BRINQ_FOTOS && BRINQ_FOTOS[id]) || "img/brinq/" + id + ".webp"; }
function imgB(id, cls) { var f = fotoB(id), d = !f && window.BRINQ_DESENHOS && BRINQ_DESENHOS[id]; if (d) return '<span class="' + cls + ' cena">' + d + '</span>'; return '<span class="' + cls + '">' + (f ? '<img src="' + f + '" alt="" loading="lazy">' : ic("i-blocks")) + '</span>'; }
function evitarTxt(m) { return m >= 999 ? "Evitar" : "Só depois de " + (m / 12) + " anos"; }
function cartaoB(b, nao) { return '<button class="gcard bcard" type="button" data-x="brinq:' + b[0] + '">' + imgB(b[0], "gimg") + '<span class="gt"><b>' + b[1] + '</b><small>' + (nao ? b[3] : b[4]) + '</small><span class="tag ' + (nao ? "no" : "ok") + '">' + (nao ? evitarTxt(b[2]) : "Pode") + '</span></span></button>'; }
function viewBrinquedos() {
  var agora = faixaB(idadeMeses()), f = ui.brFx == null ? agora : faixaB(ui.brFx), nao = ui.brVer === "nao", l = nao ? brinqNao(f) : brinqDa(f);
  l = l.filter(function (b) { return fotoB(b[0]); }).concat(l.filter(function (b) { return !fotoB(b[0]); }));
  var h = '<div class="agebar"><label for="brIdade">Ver para a idade</label><select id="brIdade">' + FAIXAS_B.map(function (x) { return '<option value="' + x.id + '"' + (x === f ? ' selected' : '') + '>' + x.n + (x === agora ? ' (agora)' : '') + '</option>'; }).join("") + '</select></div>';
  h += '<div class="seg" role="group" aria-label="O que ver">' + [["pode", "Pode brincar", brinqDa(f).length], ["nao", "Não pode", brinqNao(f).length]].map(function (x) { return '<button type="button" data-x="brver:' + x[0] + '" aria-pressed="' + ((x[0] === "nao") === nao) + '">' + x[1] + '<small>' + x[2] + '</small></button>'; }).join("") + '</div>';
  h += '<section class="block"><h2>' + (nao ? "Evite: " : "") + f.n + '</h2>' + (nao ? '<p class="muted" style="margin:0">Toque para ver o motivo e o que fazer no lugar.</p>' : '<p class="muted" style="margin:0">' + f.d + '</p>') + '<div class="gcards">' + l.map(function (b) { return cartaoB(b, nao); }).join("") + '</div></section>';
  if (!nao) h += '<section class="block"><h2>Brincar sem comprar nada</h2><ul class="gsteps">' + f.f.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></section>';
  h += '<section class="block"><h2>Antes de comprar</h2><div class="rules">' + REGRAS_B.map(function (r) { return '<div class="rule"><b>' + r[0] + '</b><small>' + r[1] + '</small></div>'; }).join("") + '</div></section>';
  if (nao) h += '<button class="btn ghost" type="button" data-guia="saude:engasgo">O que fazer se engasgar</button><p class="warnbox" style="margin:0">Engoliu pilha ou ímã, ou você desconfia? Vá ao pronto-socorro na hora, mesmo sem sintoma.</p>' + SOS;
  return h + '<p class="fonte">Fonte: guia “Segurança na escolha de brinquedos”, da Sociedade Brasileira de Pediatria (dezembro de 2026). A idade é uma média: olhe também o que ela já consegue fazer e converse com o pediatra. As fotos são exemplos, não indicação de marca.</p><button class="pill" type="button" data-x="brcred:1" style="justify-self:start">De quem são as fotos</button>';
}
function folha(html, tela) { sheet.innerHTML = '<div class="wrap top"><button class="iconbtn" type="button" data-close aria-label="Voltar">' + ic("i-back") + '</button></div><div class="wrap" style="display:grid;gap:18px">' + html + '</div>'; sheet.hidden = false; sheet.scrollTop = 0; document.body.style.overflow = "hidden"; sheet.dataset.tela = tela; }
function creditoB(id) { var c = window.BRINQ_CREDITOS && BRINQ_CREDITOS[id]; return c ? '<p class="fonte">Foto: ' + esc(c[1]) + ', <a href="' + c[4] + '" target="_blank" rel="noopener">Wikimedia Commons</a>, licença ' + (c[3] ? '<a href="' + c[3] + '" target="_blank" rel="noopener">' + c[2] + '</a>' : c[2]) + '. Recortada e reduzida.</p>' : ''; }
function openBrinq(id) {
  var b = BRINQ.filter(function (x) { return x[0] === id; })[0], n = BRINQ_NAO.filter(function (x) { return x[0] === id; })[0], h;
  if (b) h = imgB(id, "ghero") + '<div class="rhead"><span class="tag ok" style="justify-self:start">Pode, ' + (b[2] ? "a partir de " + (b[2] === 18 ? "1 ano e meio" : idadeTxt(b[2])) : "desde o nascimento") + '</span><h1>' + b[1] + '</h1><p class="lead">' + b[4] + '</p></div><p class="warnbox" style="margin:0"><b>Cuidado:</b> ' + b[5] + '</p><p class="note" style="margin:0">Confira o selo do Inmetro e a idade na caixa.</p>';
  else if (n) h = imgB(id, "ghero") + '<div class="rhead"><span class="tag no" style="justify-self:start">' + evitarTxt(n[2]) + '</span><h1>' + n[1] + '</h1><p class="lead">' + n[3] + '</p></div><p class="note" style="margin:0"><b>O que fazer:</b> ' + n[4] + '</p>' + (id === "pilha" || id === "imas" || id === "gel" ? '<p class="warnbox" style="margin:0">Se engoliu, ou você desconfia, vá ao pronto-socorro na hora, mesmo sem sintoma.</p>' + SOS : "");
  else return;
  folha(h + '<p class="fonte">Fonte: Sociedade Brasileira de Pediatria.</p>' + creditoB(id), "brinq");
}
function openCreditosB() {
  var c = window.BRINQ_CREDITOS || {}, t = {}; BRINQ.concat(BRINQ_NAO).forEach(function (b) { t[b[0]] = b[1]; });
  folha('<div class="rhead"><h1>De quem são as fotos</h1><p class="lead">Fotos de uso livre do Wikimedia Commons, recortadas e reduzidas. Obrigada a quem fotografou. Os desenhos foram feitos para o app.</p></div><div class="list">' + Object.keys(c).filter(function (k) { return t[k]; }).map(function (k) { return '<div class="cred"><b>' + t[k] + '</b>' + creditoB(k) + '</div>'; }).join("") + '</div>', "brinq");
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":");
  if (p[0] === "brinq") openBrinq(p[1]); else if (p[0] === "brcred") openCreditosB(); else if (p[0] === "brver") { ui.brVer = p[1]; keepRender(); }
});
document.addEventListener("change", function (e) { if (e.target.id === "brIdade") { ui.brFx = +e.target.value; keepRender(); } });
