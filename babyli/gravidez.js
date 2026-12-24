/* BabyLi: gravidez semana a semana. Fontes: Caderneta Brasileira da Gestante e Calendário Nacional de Vacinação 2026 (Ministério da Saúde).
   Tamanho e peso são médias (tabela de crescimento fetal): até 19 semanas da cabeça ao bumbum; a partir de 20, da cabeça aos pés. */
var SEMANAS = { // fruta, nome, cm, g, bebê, mãe
  4: ["gergelim", "uma semente de gergelim", .1, 0, "Acabou de se prender no útero e está começando a crescer.", "A menstruação atrasou? Faça o teste e marque o pré-natal logo."],
  5: ["semente", "uma semente de maçã", .3, 0, "O coração e o sistema nervoso começam a se formar.", "Sono, enjoo e seios sensíveis são comuns."],
  6: ["ervilha", "uma ervilha", .6, 0, "O coração começa a bater. Aparecem os brotinhos dos braços e das pernas.", "Comer pouco e várias vezes ajuda no enjoo."],
  7: ["mirtilo", "um mirtilo", 1, 1, "O rosto ganha forma e o cérebro cresce rápido.", "O primeiro ultrassom costuma ser entre 7 e 12 semanas."],
  8: ["framboesa", "uma framboesa", 1.6, 1, "Os dedinhos das mãos e dos pés começam a aparecer.", "O cansaço pode aumentar. Descanse quando puder."],
  9: ["uva", "uma uva", 2.3, 2, "Já se mexe, mas você ainda não sente.", "Vontade de fazer xixi toda hora é comum."],
  10: ["morango", "um morango", 3.1, 4, "Os órgãos principais já começaram a se formar e agora vão amadurecer.", "Leve suas dúvidas anotadas para a consulta."],
  11: ["figo", "um figo", 4.1, 7, "As orelhas e as unhas estão se formando.", "O enjoo pode começar a diminuir nas próximas semanas."],
  12: ["limao", "um limão", 5.4, 14, "Abre e fecha as mãozinhas. O coração já pode ser ouvido no pré-natal.", "Pré-natal começado até aqui é o ideal."],
  13: ["pessego", "um pêssego", 7.4, 23, "As impressões digitais estão se formando.", "Fim do primeiro trimestre."],
  14: ["laranja", "uma laranja pequena", 8.7, 43, "Já dá para ver os movimentos no ultrassom.", "Começa o segundo trimestre. Muita gente se sente mais disposta."],
  15: ["maca", "uma maçã", 10.1, 70, "Os ossinhos estão ficando mais firmes.", "A barriga começa a aparecer."],
  16: ["abacate", "um abacate", 11.6, 100, "Mexe os olhos e faz caretinhas.", "Os primeiros movimentos podem ser sentidos entre 16 e 22 semanas."],
  17: ["pera", "uma pera", 13, 140, "Começa a juntar gordura debaixo da pele.", "Dormir de lado costuma ser mais confortável."],
  18: ["manga", "uma manga", 14.2, 190, "Começa a ouvir os sons do seu corpo.", "Converse e cante: a sua voz é a mais conhecida."],
  19: ["cacau", "um cacau", 15.3, 240, "Uma camada branquinha protege a pele.", "Hidrate a pele e beba bastante água."],
  20: ["banana", "uma banana", 25.6, 300, "Metade do caminho! Dorme e acorda várias vezes.", "A vacina dTpa já pode ser tomada a partir desta semana."],
  21: ["pepino", "um pepino", 26.7, 360, "Os movimentos ficam mais fortes.", "Repare nos horários em que o bebê mexe mais."],
  22: ["toranja", "uma toranja", 27.8, 430, "Sobrancelhas e cabelinhos começam a aparecer.", "Use sapato confortável e cuide para não cair."],
  23: ["papaia", "um mamão papaia", 28.9, 501, "Reage a sons e à sua voz.", "Inchaço leve nos pés pode aparecer. Se for de repente, procure atendimento."],
  24: ["milho", "uma espiga de milho", 30, 600, "Os pulmões estão se desenvolvendo.", "Entre 24 e 28 semanas é a hora do exame da glicose."],
  25: ["abobrinha", "uma abobrinha", 34.6, 660, "Ganha gordura e a pele fica mais lisinha.", "Caminhar e alongar ajudam nas costas, se a equipe liberou."],
  26: ["uvas", "um cacho de uvas", 35.6, 760, "Os olhos começam a abrir.", "Vale começar a pensar no plano de parto."],
  27: ["melao", "um melãozinho", 36.6, 875, "Dorme e acorda em horários mais regulares.", "Fim do segundo trimestre."],
  28: ["berinjela", "uma berinjela grande", 37.6, 1005, "Percebe a luz e pode virar a cabeça para ela.", "Vacina contra o VSR (bronquiolite) a partir de agora. As consultas passam a ser de 15 em 15 dias."],
  29: ["moranga", "uma moranguinha", 38.6, 1153, "Os músculos e os pulmões amadurecem.", "Azia e falta de sono são comuns. Coma menos de cada vez."],
  30: ["coco", "um coco", 39.9, 1319, "O cérebro cresce muito nesta fase.", "Conheça a maternidade: você tem direito a visitar antes."],
  31: ["bananas", "um cacho de bananas", 41.1, 1502, "Mexe os braços e as pernas com força.", "A barriga pode endurecer por alguns momentos, sem dor."],
  32: ["abacaxi", "um abacaxi", 42.4, 1702, "Treina a respiração e já tem unhas.", "Boa hora para separar a mala da maternidade."],
  33: ["mamao", "um mamão formosa", 43.7, 1918, "Os ossos endurecem, mas a cabeça continua flexível para nascer.", "Durma de lado, com um travesseiro entre as pernas."],
  34: ["melao", "um melão", 45, 2146, "Costuma ficar de cabeça para baixo.", "Deixe os documentos e os exames em uma pasta só."],
  35: ["abobora", "uma abóbora", 46.2, 2383, "Os órgãos estão quase prontos.", "Combine quem vai acompanhar você no parto."],
  36: ["cocoverde", "um coco verde", 47.4, 2622, "Engorda um pouquinho todo dia.", "As consultas passam a ser toda semana."],
  37: ["melancia", "uma melancia pequena", 48.6, 2859, "Já está pronto para nascer.", "Contrações que ficam regulares, fortes e próximas são sinal de parto."],
  38: ["pescoco", "uma abóbora de pescoço", 49.8, 3083, "Pulmões e cérebro continuam amadurecendo.", "Descanse e deixe a mala perto da porta."],
  39: ["jaca", "uma jaca pequena", 50.7, 3288, "Tem pouco espaço, mas deve continuar mexendo.", "Se mexer menos que o normal, vá à maternidade."],
  40: ["melancia", "uma melancia", 51.2, 3462, "Chegou a semana prevista!", "Poucos bebês nascem no dia certo. Siga indo às consultas."],
  41: ["talhada", "uma melancia das grandes", 51.7, 3597, "Ainda pode nascer nos próximos dias.", "Fale com a maternidade sobre os próximos passos."]
};
var EXAMES_G = [
  ["1º trimestre ou primeira consulta", 0, [["hemo1", "Hemograma", "Vê se há anemia"], ["tipo", "Tipo de sangue e fator Rh", "Com Coombs indireto se o Rh for negativo"], ["eletro", "Eletroforese de hemoglobina", "Doença falciforme e outras"], ["gli1", "Glicemia em jejum", "Açúcar no sangue"], ["sif1", "Sífilis", "Teste rápido ou VDRL"], ["hiv1", "HIV", "Teste rápido ou sorologia"], ["hepb", "Hepatite B", "HBsAg ou teste rápido"], ["hepc", "Hepatite C", "Anti-HCV ou teste rápido"], ["toxo1", "Toxoplasmose", "IgG e IgM"], ["htlv", "HTLV", "Sorologia"], ["uri1", "Urina e urocultura", "Infecção urinária"], ["us1", "Ultrassom", "De preferência entre 7 e 12 semanas"]]],
  ["2º trimestre", 14, [["totg", "Teste da glicose (TOTG 75 g)", "De preferência entre 24 e 28 semanas"], ["toxo2", "Toxoplasmose", "Repete se você nunca teve"], ["coo2", "Coombs indireto", "Só se o Rh for negativo"]]],
  ["3º trimestre", 28, [["hemo3", "Hemograma", "Repete"], ["gli3", "Glicemia em jejum", "Repete"], ["sif3", "Sífilis", "Repete"], ["hiv3", "HIV", "Repete"], ["uri3", "Urina e urocultura", "Repete"], ["toxo3", "Toxoplasmose", "Repete se você nunca teve"], ["coo3", "Coombs indireto", "Só se o Rh for negativo"]]],
  ["Dentista", 0, [["dente", "Consulta com o dentista", "Pelo menos uma no pré-natal"]]]
];
var VACINAS_G = [["gripe", "Gripe (influenza)", "Uma dose, em qualquer fase da gravidez", 0], ["covid", "Covid-19", "Uma dose em cada gravidez, em qualquer fase", 0], ["hepb", "Hepatite B", "Só se você não tem as 3 doses. O posto confere a caderneta", 0], ["dt", "Difteria e tétano (dT)", "Só se faltam doses anteriores. O posto confere", 0], ["dtpa", "dTpa (coqueluche, difteria e tétano)", "Uma dose em cada gravidez, a partir de 20 semanas", 20], ["vsr", "VSR (bronquiolite)", "Uma dose em cada gravidez, a partir de 28 semanas", 28]];
var MALA = [["Documentos", ["Documento com foto e CPF", "Cartão do SUS ou do convênio", "Caderneta da Gestante", "Exames e ultrassons", "Plano de parto"]], ["Para você", ["Camisolas ou roupas abertas na frente", "Sutiã de amamentação", "Calcinhas confortáveis", "Absorventes grandes", "Chinelo e itens de banho", "Roupa para a saída", "Carregador do celular"]], ["Para o bebê", ["Bodies e macacões (RN e P)", "Meias, touca e luvinhas", "Manta", "Fraldas RN", "Roupa da saída", "Bebê conforto no carro"]]];
GUIAS.gravidez = [
  { id: "gcomer", t: "Comer bem", sub: "O que priorizar e evitar", ic: "i-apple", tom: "ok", p: ["Arroz com feijão, legumes, verduras, frutas, ovos e carnes bem cozidas todo dia.", "Beba água filtrada ao longo do dia.", "Evite carne, ovo e peixe crus ou malpassados.", "Lave frutas e verduras com água e a solução de hipoclorito, como diz o rótulo.", "Deixe para lá refrigerante, salgadinho, embutidos e macarrão instantâneo.", "Não use bebida alcoólica nem cigarro.", "Ácido fólico, ferro e qualquer remédio ou chá: só como a equipe do pré-natal indicou."] },
  { id: "genjoo", t: "Enjoo e azia", sub: "Como aliviar", ic: "i-cup", tom: "ok", p: ["Coma pouco e várias vezes: ficar muito tempo sem comer piora.", "Alimentos leves ou frios costumam cair melhor.", "Tome líquidos em pequenos goles.", "Evite deitar logo depois de comer.", "Fritura e comida muito temperada pioram a azia."], alerta: "Vomita tudo, não consegue beber água ou faz pouco xixi: procure atendimento." },
  { id: "gmover", t: "Atividade física", sub: "Com liberação da equipe", ic: "i-steps", tom: "ok", p: ["Pergunte no pré-natal antes de começar.", "Caminhada, alongamento, hidroginástica e natação são boas opções.", "O ritmo certo é aquele em que você ainda consegue conversar.", "Evite o sol forte, das 11 às 14 horas, e lugares com risco de queda."], alerta: "Não faça exercício se houver sangramento, perda de líquido ou sinal de parto antes da hora." },
  { id: "gmala", t: "Mala da maternidade", sub: "Lista para marcar", ic: "i-check", tom: "ok", p: ["Deixe pronta por volta de 32 a 35 semanas.", "Pergunte à maternidade o que ela fornece e o que precisa levar.", "Você tem direito a um acompanhante da sua escolha no parto."], mala: 1 },
  { id: "gparto", t: "Sinais do parto", sub: "Quando ir para a maternidade", ic: "i-clock", tom: "warn", p: ["Barriga que endurece de vez em quando, sem ritmo e sem dor, é treino do corpo.", "No parto, as contrações ficam regulares, mais fortes e mais próximas.", "Pode sair um muco grosso, às vezes com um pouco de sangue.", "Se a bolsa romper, veja a cor do líquido e vá para a maternidade, mesmo sem dor.", "Leve a Caderneta da Gestante e a mala."], alerta: "Antes de 37 semanas, com sangramento, líquido verde ou amarelado, ou bebê mexendo menos: vá na hora." },
  { id: "gamamentar", t: "Preparar a amamentação", sub: "Antes de o bebê nascer", ic: "i-milk", tom: "ok", p: ["O peito se prepara sozinho: não precisa passar bucha nem creme no bico.", "Pode sair colostro no fim da gravidez. É normal.", "Peça para o bebê mamar na primeira hora de vida.", "Descubra onde fica o banco de leite mais perto: ele ajuda de graça."] },
  { id: "gmente", t: "Como você está", sub: "Emoções e apoio", ic: "i-heart", tom: "ok", p: ["Alegria, medo e insegurança podem vir juntos. É comum.", "Conte para a equipe do pré-natal como você se sente.", "Divida as tarefas e aceite ajuda.", "Você não precisa dar conta de tudo sozinha."], alerta: "Tristeza que não passa ou vontade de se machucar: procure ajuda agora. CVV: ligue 188, 24 horas, de graça. Violência contra a mulher: ligue 180." }
];
var ALERTA_G = ["Sangramento pela vagina", "Perda de líquido ou contrações fortes antes de 37 semanas", "Dor forte ou que não passa na barriga", "Pressão de 14 por 9 ou mais", "Dor de cabeça forte ou que não melhora", "Vista embaçada, luzinhas ou perda de visão", "Inchaço de repente no rosto, nas mãos ou nas pernas", "Bebê mexendo menos, ou mais de 4 horas sem mexer depois de 20 semanas", "Febre de 37,8 °C ou mais", "Dor ou ardência para fazer xixi", "Dor no peito, falta de ar, desmaio ou convulsão", "Manchas vermelhas na pele ou olhos vermelhos"];

function gest(dum) { var d = new Date((dum || perfil.dum) + "T12:00:00"), dias = Math.max(0, Math.round((hoje12() - d) / 864e5)), dpp = new Date(d); dpp.setDate(dpp.getDate() + 280); return { dias: dias, s: Math.floor(dias / 7), r: dias % 7, dpp: dpp, falta: 280 - dias }; }
function semTxt(g) { return g.s + (g.s === 1 ? " semana" : " semanas") + (g.r ? " e " + g.r + (g.r === 1 ? " dia" : " dias") : ""); }
function triDe(s) { return s < 14 ? 1 : s < 28 ? 2 : 3; }
function mesG(s) { return Math.min(9, s <= 4 ? 1 : s <= 8 ? 2 : s <= 13 ? 3 : s <= 17 ? 4 : s <= 22 ? 5 : s <= 27 ? 6 : s <= 31 ? 7 : s <= 35 ? 8 : 9); }
function pesoFeto(g) { return g < 1 ? "menos de 1 g" : g < 1000 ? g + " g" : String((g / 1000).toFixed(1)).replace(".", ",") + " kg"; }
function cmTxt(c) { return String(c).replace(".", ",") + " cm"; }
function cartaoSemana(s) {
  var x = SEMANAS[s];
  return '<section class="fruta"><div class="frimg">' + DES.fruta(x[0]) + '</div><div><span class="eyebrow">Semana ' + s + '</span><h2>Do tamanho de ' + x[1] + '</h2><p class="medg"><b>' + cmTxt(x[2]) + '</b><b>' + pesoFeto(x[3]) + '</b></p></div></section>' +
    '<div class="facts cx">' + fact("i-baby", "O bebê", x[4]) + fact("i-heart", "Você", x[5]) + '</div>';
}
function proximosG(s) {
  var vac = load("gvac", {}), ex = load("gex", {}), pc = proximaConsulta(), h = "";
  if (pc) h += linha('data-saba="pediatra"', "i-steth", (pc.ret ? "Retorno: " : "Pré-natal: ") + quandoTxt(pc.data, pc.hora), pc.c.medico ? esc(pc.c.medico) : "Toque para ver");
  else h += linha('data-saba="pediatra"', "i-steth", "Marcar a próxima consulta", s < 28 ? "Até 28 semanas, uma por mês" : s < 36 ? "De 28 a 36 semanas, a cada 15 dias" : "A partir de 36 semanas, toda semana");
  var v = VACINAS_G.filter(function (x) { return !vac[x[0]] && x[0] !== "hepb" && x[0] !== "dt" && s >= x[3]; }); if (v.length) h += linha('data-saba="vacinas"', "i-syringe", "Vacinas para tomar ou marcar", v.map(function (x) { return x[1].split(" (")[0]; }).join(", "));
  var tr = EXAMES_G[triDe(s) - 1], fal = tr[2].filter(function (x) { return !ex[x[0]]; }).length; if (fal) h += linha('data-saba="exames"', "i-check", "Exames do " + triDe(s) + "º trimestre", fal + (fal === 1 ? " para marcar" : " para marcar"));
  var us = ULTRAS.filter(function (x) { return x[0] !== "d3" && x[0] !== "cresc" && s >= x[2] && s <= x[3] && !ultrasG().some(function (y) { return y.tipo === x[0]; }) && !(x[0] === "primeiro" && ex.us1); })[0]; if (us) h += linha('data-saba="ultra"', "i-camera", us[1], us[4]);
  if (s >= 14) h += linhaEnxoval();
  return '<section class="block"><header><h2>Pré-natal agora</h2><button class="link" type="button" data-tab="saude">Abrir Saúde</button></header><div class="linhas">' + h + '</div></section>';
}
function notaG() { return '<p class="note"><b>Importante:</b> informações gerais baseadas na Caderneta Brasileira da Gestante (Ministério da Saúde). Tamanho, peso e fruta são uma média e uma brincadeira de comparação: quem diz se o bebê está crescendo bem é o ultrassom e a sua equipe. Emergência: 192 (SAMU).</p>'; }
function viewGravidez(t) {
  var g = gest(), s = Math.min(41, Math.max(4, g.s)), nome = perfil.nome ? esc(perfil.nome) : "o bebê", h;
  if (t === "saude") return saudeG(g);
  if (t === "cuidados") return viewCuidadosG();
  if (t === "album") return albumG(g);
  if (t !== "inicio") {
    var v = ui.gSem || s, op = ""; for (var i = 4; i <= 41; i++) op += '<button class="semb' + (i === s ? ' atual' : '') + '" type="button" data-x="gsem:' + i + '" aria-pressed="' + (i === v) + '" aria-label="Semana ' + i + '"><span>' + DES.fruta(SEMANAS[i][0]) + '</span><b>' + i + '</b></button>';
    return cabeca("i-baby", "Semana a semana", "Toque em uma semana para ver o bebê.") + '<div id="gsemTopo">' + cartaoSemana(v) + '</div><section class="block"><h2>Todas as semanas</h2><div class="semanas">' + op + '</div><p class="dica"><i></i>O ponto roxo marca a semana de agora.</p></section>' + notaG();
  }
  h = cabeca("i-home", "Gravidez" + (perfil.nome ? " de " + nome : ""), semTxt(g) + " · " + triDe(g.s) + "º trimestre");
  h += '<section class="hero gest"><div class="big"><b>' + g.s + '</b><span>' + (g.s === 1 ? 'semana' : 'semanas') + (g.r ? ' e ' + g.r + (g.r === 1 ? ' dia' : ' dias') : '') + '<small>' + mesG(g.s) + 'º mês</small></span></div><div class="bar" role="img" aria-label="' + Math.min(100, Math.round(g.dias / 2.8)) + '% da gravidez"><i style="width:' + Math.min(100, g.dias / 2.8) + '%"></i></div>' +
    '<p>' + (g.falta > 0 ? 'Faltam <b>' + g.falta + (g.falta === 1 ? ' dia' : ' dias') + '</b> para a data prevista, ' + fmtData(g.dpp) + '.' : 'A data prevista era ' + fmtData(g.dpp) + '. ' + (g.s >= 41 ? 'Fale com a maternidade sobre os próximos passos.' : 'O bebê pode nascer a qualquer momento.')) + '</p></section>';
  h += g.s < 4 ? '<p class="note">As primeiras 4 semanas contam desde a última menstruação. A primeira frutinha aparece na semana 4.</p>' : cartaoSemana(s) + '<button class="btn ghost" type="button" data-tab="comer">Ver todas as semanas</button>';
  h += proximosG(g.s) + '<button class="linha solta alerta" type="button" data-tab="saude"><span class="li no">' + ic("i-alert") + '</span><span><b>Sinais de alerta</b><small>Quando ir para a maternidade na hora</small></span><svg class="seta" aria-hidden="true"><use href="#i-chev"/></svg></button>';
  h += '<section class="mesv"><div><span class="eyebrow" style="display:block">Quando chegar o dia</span><b>' + (perfil.nome ? nome + ' nasceu?' : 'O bebê nasceu?') + '</b><p class="muted" style="margin:4px 0 0">O app muda para o acompanhamento do bebê e guarda a gravidez.</p></div>' + xbtn("nasceu", "Nasceu!", "btn") + '</section><div id="installSlot"></div>';
  return h + notaG();
}
function listaMarcar(itens, marc, attr) { return itens.map(function (x) { return '<label class="vrow"><input type="checkbox" data-g="' + attr + ':' + x[0] + '"' + (marc[x[0]] ? ' checked' : '') + '><span><b>' + x[1] + '</b>' + (x[2] ? '<small>' + x[2] + '</small>' : '') + (marc[x[0]] && marc[x[0]] !== 1 ? '<small>Marcado em ' + dataBR(marc[x[0]]) + '</small>' : '') + '</span></label>'; }).join(""); }
function saudeG(g) {
  var aba = ui.saudeAba || "guia", s = g.s, fr = { guia: "Quando procurar ajuda na hora.", pediatra: "Suas consultas do pré-natal.", ultra: "Quando fazer, e as imagens guardadas.", exames: "Marque os que você já fez.", vacinas: "Protegem você e o bebê.", pressao: "Anote o que mediram na consulta." }; if (!fr[aba]) aba = "guia";
  var h = cabeca(aba === "guia" ? "saude:alerta" : "saude:" + aba, "Saúde", fr[aba], subnav([["guia", "Alerta"], ["pediatra", "Pré-natal"], ["ultra", "Ultrassom"], ["exames", "Exames"], ["vacinas", "Vacinas"], ["pressao", "Pressão e peso"]], aba, "data-saba"));
  if (aba === "guia") h += '<section class="urg"><h2>Vá para a maternidade se tiver</h2>' + SOS + '<ul class="alg">' + ALERTA_G.map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul></section><p class="note">Na dúvida, vá. Você não precisa ter certeza para ser atendida.</p>';
  else if (aba === "pediatra") h += '<p class="note" style="margin:0"><b>No mínimo 7 consultas</b> e uma com o dentista. Até 28 semanas, uma por mês; de 28 a 36, a cada 15 dias; depois, toda semana. O pré-natal vai até o parto.</p>' + viewPediatra();
  else if (aba === "ultra") h += viewUltra(g);
  else if (aba === "exames") { var ex = load("gex", {}); EXAMES_G.forEach(function (x, i) { var f = x[2].filter(function (y) { return ex[y[0]]; }).length; h += '<section class="vgroup' + (i === triDe(s) - 1 ? ' now' : '') + '"><header><b>' + x[0] + '</b><span class="tag ' + (f === x[2].length ? 'ok' : 'age') + '">' + f + ' de ' + x[2].length + '</span></header>' + listaMarcar(x[2], ex, "gex") + '</section>'; }); h += '<p class="fonte">Lista de rotina da Caderneta Brasileira da Gestante. A sua equipe pode pedir outros ou dispensar algum.</p>'; }
  else if (aba === "vacinas") h += '<section class="vgroup">' + listaMarcar(VACINAS_G.map(function (x) { return [x[0], x[1], x[2] + (s < x[3] ? ". Daqui a " + (x[3] - s) + (x[3] - s === 1 ? " semana" : " semanas") : "")]; }), load("gvac", {}), "gvac") + '</section><p class="note">De graça no posto. Febre amarela só com avaliação. Tríplice viral, varicela e dengue não são tomadas na gravidez.</p><p class="fonte">Fonte: Calendário Nacional de Vacinação da Gestante 2026, do Ministério da Saúde.</p>';
  else {
    var l = load("gpressao", []).slice().sort(function (a, b) { return b.data.localeCompare(a.data) || b.id - a.id; });
    h += '<div class="grow"><form id="pressForm"><div class="field"><label for="prData">Data</label><input id="prData" type="date" value="' + hojeISO() + '" max="' + hojeISO() + '" required></div><div class="field"><label for="prPeso">Peso (kg)</label><input id="prPeso" type="number" inputmode="decimal" step="0.1" min="30" max="250"></div><div class="field"><label for="prSis">Pressão maior</label><input id="prSis" type="number" inputmode="numeric" min="60" max="260" placeholder="Ex.: 120"></div><div class="field"><label for="prDia">Pressão menor</label><input id="prDia" type="number" inputmode="numeric" min="30" max="160" placeholder="Ex.: 80"></div><p class="err" id="prErr" role="alert" hidden style="grid-column:1/-1"></p><button class="btn" type="submit">Anotar</button></form></div>';
    if (l[0] && l[0].sis && (l[0].sis >= 140 || l[0].dia >= 90)) h += '<p class="warnbox" style="margin:0"><b>Pressão alta na última medida.</b> ' + (l[0].sis >= 160 || l[0].dia >= 110 ? 'Procure atendimento agora ou ligue 192.' : 'Procure hoje o serviço de saúde mais perto, mesmo sem sentir nada.') + '</p>';
    h += l.length ? '<div class="mlist">' + l.map(function (x) { return '<div class="mrow"><span><b>' + [x.sis ? x.sis + " por " + x.dia : "", x.peso ? String(x.peso).replace(".", ",") + " kg" : ""].filter(Boolean).join(" · ") + '</b><small>' + dataBR(x.data) + '</small></span>' + xbtn("delpress:" + x.id, "Apagar", "pill") + '</div>'; }).join("") + '</div>' : '<p class="empty">Anote a pressão e o peso de cada consulta.</p>';
    h += '<p class="fonte">12 por 8 é 120 por 80. A partir de 14 por 9 (140 por 90) é pressão alta na gravidez.</p>';
  }
  return h + (aba === "guia" ? "" : SOS) + notaG();
}
function barrigas() { return Object.keys(ALB).filter(function (k) { return k.indexOf("bar-") === 0; }).map(function (k) { return +k.slice(4); }).sort(function (a, b) { return a - b; }); }
function gradeBarriga(lista, agora) {
  return '<div class="months">' + lista.map(function (i) { var a = ALB["bar-" + i]; return '<button class="mtile' + (i === agora ? ' now' : '') + '" type="button" data-x="barriga:' + i + '"><span class="ph">' + (a && a.foto ? '<img src="' + a.foto + '" alt="Barriga na semana ' + i + '">' : ic("i-camera")) + '</span><span class="lb"><b>' + i + ' semanas</b><small>' + (a && a.foto ? 'com foto' : 'sem foto') + '</small></span></button>'; }).join("") + '</div>';
}
function albumG(g) {
  var h = cabeca("album:" + (ui.galb === "fotos" ? "meses" : "barriga"), "Álbum da gravidez", "Fica guardado só neste celular.", '<nav class="subnav" aria-label="Opções desta parte">' + [["barriga", "Barriga por semana"], ["fotos", "Todas as fotos"]].map(function (x) { return '<button type="button" data-x="galb:' + x[0] + '" aria-current="' + ((ui.galb || "barriga") === x[0] ? "page" : "false") + '">' + x[1] + '</button>'; }).join("") + '</nav>'), s = Math.min(42, Math.max(4, g.s)), l = [];
  if (albErro) h += '<p class="warnbox" style="margin:0">' + albErro + '</p>'; if (!albPronto) return h + '<p class="empty">Abrindo o álbum…</p>';
  if (ui.galb === "fotos") return h + galeriaG() + copiaHTML();
  for (var i = s; i >= 4; i--) l.push(i);
  return h + gradeBarriga(l, s) + copiaHTML();
}
function editarBarriga(i) {
  var a = ALB["bar-" + i] || {};
  modal.innerHTML = '<form class="card" id="edForm"><h2>Barriga de ' + i + ' semanas</h2>' + editorFoto(a.foto) + '<div class="field"><label for="edNota">O que marcou esta semana</label><textarea id="edNota" rows="3" maxlength="600" placeholder="Ex.: senti mexer pela primeira vez.">' + esc(a.nota || "") + '</textarea></div><div class="row2"><button class="btn ghost" type="button" data-cancel>Cancelar</button><button class="btn" type="submit">Salvar</button></div></form>';
  ligarEditor(function () { var o = { k: "bar-" + i, foto: ui.edFoto, nota: document.getElementById("edNota").value.trim() }; return !o.foto && !o.nota ? albApagar(o.k) : albSalvar(o); });
}
function malaHTML() { var m = load("gmala", {}); return MALA.map(function (x, i) { return '<section class="vgroup"><header><b>' + x[0] + '</b></header>' + listaMarcar(x[1].map(function (y, j) { return [i + "-" + j, y]; }), m, "gmala") + '</section>'; }).join(""); }
document.addEventListener("change", function (e) {
  var d = (e.target.dataset || {}).g; if (!d) return;
  var p = d.split(":"), v = load(p[0], {}); if (e.target.checked) v[p[1]] = p[0] === "gmala" ? 1 : hojeISO(); else delete v[p[1]]; save(p[0], v); if (sheet.hidden) keepRender();
});
document.addEventListener("submit", function (e) {
  if (e.target.id !== "pressForm") return; e.preventDefault();
  var v = function (i) { return parseFloat(document.getElementById(i).value) || null; }, s = v("prSis"), d = v("prDia"), p = v("prPeso"), er = document.getElementById("prErr"), m = !s && !d && !p ? "Preencha o peso ou a pressão." : !!s !== !!d ? "Coloque os dois números da pressão." : s && s <= d ? "O número maior vem primeiro." : "";
  if (m) { er.hidden = false; er.textContent = m; return; }
  var l = load("gpressao", []); l.push({ id: Date.now(), data: document.getElementById("prData").value || hojeISO(), sis: s, dia: d, peso: p }); save("gpressao", l); keepRender();
});
