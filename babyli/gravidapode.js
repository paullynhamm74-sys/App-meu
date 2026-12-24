/* BabyLi: na gravidez, o que pode e o que não pode comer e beber, fazer em casa e nos exercícios.
   Fontes: Caderneta Brasileira da Gestante (Ministério da Saúde); NHS "Foods to avoid in pregnancy" (rev. junho de 2026), "Exercise in pregnancy" (rev. setembro de 2026),
   "Infections in pregnancy", "Back pain in pregnancy", "Using hair dye in pregnancy"; ACOG "Exercise During Pregnancy", "Travel During Pregnancy" e "Ask ACOG: sauna/hot tub".
   [nome, "ok" | "warn" | "no", texto, palavras de busca] */
var PODE_G = {
  comer: [
    ["Comidas", "i-bowl", [
      ["Arroz, feijão, milho e mandioca", "ok", "A base do prato. Coma todo dia.", "batata inhame macarrão"],
      ["Frutas, verduras e legumes", "ok", "Prefira a fruta inteira ao suco. Lave bem com água e hipoclorito, como diz o rótulo, e enxágue.", "salada alface tomate mamão abacaxi"],
      ["Carne e frango bem cozidos", "ok", "Sem nenhuma parte rosada ou com sangue.", "bife hambúrguer linguiça porco"],
      ["Ovo bem cozido", "ok", "Clara e gema firmes.", "omelete mexido"],
      ["Peixe cozido ou assado", "ok", "Sardinha e salmão: até 2 porções por semana.", "tilápia merluza"],
      ["Camarão e frutos do mar bem cozidos", "ok", "Só bem cozidos e quentes.", "lula caranguejo siri mexilhão"],
      ["Leite, iogurte e queijo pasteurizados", "ok", "Veja a palavra “pasteurizado” no rótulo. Mussarela, requeijão, ricota e cottage entram aqui.", "muçarela minas manteiga"],
      ["Amendoim e castanhas", "ok", "Pode, se você não tem alergia.", "nozes amêndoa pasta"],
      ["Atum", "warn", "Até 4 latas por semana, por causa do mercúrio.", "peixe lata"],
      ["Queijo brie, camembert e gorgonzola", "warn", "Só derretidos, bem quentes. Frios, podem ter listeria.", "azul mofo roquefort"],
      ["Presunto, salame e outros frios", "warn", "São ultraprocessados: melhor evitar. Salame, só cozido até sair fumaça.", "embutido salsicha peito de peru linguiça pepperoni"],
      ["Doces, salgadinho e macarrão instantâneo", "warn", "Deixe para de vez em quando. O melhor é comida feita em casa.", "biscoito recheado bolacha chocolate miojo ultraprocessado açúcar"],
      ["Sanduíche e salada prontos", "warn", "Só bem gelados e dentro da validade. Os feitos em casa são mais seguros.", "natural padaria"],
      ["Carne crua ou malpassada", "no", "Pode passar toxoplasmose.", "carpaccio kibe cru quibe rosbife churrasco"],
      ["Peixe cru, sushi e ostra", "no", "Pode ter bactérias perigosas. Sushi só com peixe cozido.", "sashimi ceviche temaki japonês"],
      ["Salmão defumado frio", "no", "Só cozido até ficar bem quente.", "peixe curado"],
      ["Cação, peixe-espada e marlim", "no", "Têm muito mercúrio.", "tubarão"],
      ["Ovo cru ou com gema mole", "no", "Risco de salmonela. Vale para maionese caseira, mousse e massa crua de bolo.", "maionese gemada tiramisu"],
      ["Fígado", "no", "Tem vitamina A demais, que pode fazer mal ao bebê.", "bife de fígado patê"],
      ["Leite cru e queijo sem pasteurizar", "no", "Podem ter listeria, que causa aborto ou deixa o bebê muito doente.", "queijo da roça fresco artesanal vaca"]
    ]],
    ["Bebidas", "i-cup", [
      ["Água filtrada", "ok", "Beba ao longo do dia todo.", "potável"],
      ["Água de coco e suco natural", "warn", "Pode, sem açúcar e em pouca quantidade. Com diabetes ou pressão alta, pergunte antes no pré-natal.", "vitamina laranja"],
      ["Café", "warn", "Até 200 mg de cafeína por dia, somando tudo. Uma xícara tem cerca de 100 mg, e o café coado pode ter mais.", "cafezinho cafeína expresso"],
      ["Chá preto, verde e mate", "warn", "Têm cafeína: cerca de 75 mg por xícara. Entram na conta dos 200 mg.", "chimarrão tereré"],
      ["Chás de ervas", "warn", "Há pouco estudo. Pergunte no pré-natal antes de tomar qualquer um, mesmo camomila ou hortelã.", "camomila erva-doce hortelã erva cidreira"],
      ["Chá de boldo, canela, arruda e sene", "no", "São os mais citados como arriscados na gravidez. Não tome por conta própria.", "abortivo hibisco"],
      ["Refrigerante e bebida adoçada", "no", "A Caderneta da Gestante orienta evitar. Os de cola ainda têm cafeína.", "coca guaraná suco de caixinha pó"],
      ["Energético", "no", "Junta muita cafeína com açúcar.", "red bull"],
      ["Bebida alcoólica", "no", "Nenhuma quantidade é segura. Pode prejudicar o bebê para sempre.", "cerveja vinho cachaça álcool"]
    ]]
  ],
  tarefas: [
    ["Em casa", "i-home", [
      ["Lavar louça, varrer e cozinhar", "ok", "Pode, com pausas. Troque de posição e não fique muito tempo em pé parada.", "roupa passar pano"],
      ["Carregar compras leves", "ok", "Divida o peso em duas sacolas, uma em cada mão.", "mercado sacola"],
      ["Pegar algo do chão", "ok", "Dobre os joelhos e mantenha as costas retas.", "abaixar agachar"],
      ["Pegar o filho no colo", "warn", "Pode, se você estiver bem. Sente e deixe ele subir, ou agache para levantar. Com dor, sangramento ou repouso indicado, não.", "criança carregar colo"],
      ["Limpar com produtos", "warn", "Use luvas, abra as janelas e siga o rótulo. Nunca misture água sanitária com outro produto.", "faxina cloro desinfetante banheiro química"],
      ["Mexer na terra ou no jardim", "warn", "De luvas. Depois, lave as luvas e as mãos: a terra pode ter toxoplasma.", "horta plantas vaso"],
      ["Pintar parede ou móvel", "warn", "Melhor pedir para outra pessoa. Se precisar, janela aberta, luvas e nada de solvente nem de raspar tinta velha.", "tinta quarto do bebê berço"],
      ["Limpar a caixa de areia do gato", "no", "As fezes podem passar toxoplasmose. Se não houver outra pessoa: luva descartável, todo dia, e lave bem as mãos. Você não precisa se desfazer do gato.", "gatos cocô pet"],
      ["Levantar peso", "no", "Força a coluna e as juntas, que já estão mais soltas. Peça ajuda com móveis, botijão e baldes cheios.", "pesado mudança galão"],
      ["Subir em escada ou banquinho", "no", "Seu equilíbrio muda com a barriga e a queda é perigosa.", "cortina altura telhado"],
      ["Veneno, inseticida e agrotóxico", "no", "Não aplique e não fique no lugar enquanto o cheiro durar.", "barata dedetização mosquito spray"]
    ]],
    ["Beleza e bem-estar", "i-heart", [
      ["Pintar o cabelo", "warn", "A maioria dos estudos mostra que é seguro. Se quiser mais tranquilidade, espere passar de 12 semanas. Lugar arejado e teste antes.", "tintura luzes mechas henna"],
      ["Alisamento e progressiva", "no", "Alguns soltam formol, que é tóxico, no calor. O mais seguro é deixar para depois.", "escova formol química cabelo"],
      ["Sauna, ofurô e banheira muito quente", "no", "Esquentam demais o corpo, o que pode fazer mal ao bebê, principalmente no começo.", "hidromassagem spa"],
      ["Repelente", "ok", "É importante contra dengue e zika. Use os com registro na Anvisa, seguindo o rótulo.", "mosquito icaridina"]
    ]],
    ["Trabalho, passeio e rotina", "i-steps", [
      ["Trabalhar", "ok", "Pode, se a gravidez vai bem. Conte no trabalho: você tem direitos, e serviço com peso, produto químico ou radiação precisa mudar.", "emprego serviço"],
      ["Namorar", "ok", "Pode, se a gravidez vai bem. Pare e pergunte se houver sangramento, perda de líquido ou se a equipe pediu.", "sexo relação sexual"],
      ["Dirigir", "warn", "Sempre de cinto: a faixa de baixo passa embaixo da barriga e a de cima, entre os seios. Pare se estiver tonta ou com dor.", "carro cinto"],
      ["Viajar", "warn", "O melhor período é de 14 a 28 semanas. Fale antes com a equipe, veja a regra da empresa aérea e leve a Caderneta.", "avião ônibus praia"],
      ["Tomar remédio por conta própria", "no", "Nem os comuns. Pergunte antes. E não pare sozinha um remédio que já usa.", "ibuprofeno dipirona automedicação"],
      ["Cigarro, vape e fumaça dos outros", "no", "Fazem mal ao bebê. O posto ajuda a parar, de graça.", "fumar eletrônico maconha drogas"]
    ]]
  ],
  mexer: [
    ["Pode e faz bem", "i-steps", [
      ["Caminhada", "ok", "A mais fácil para começar. Tênis confortável e lugar plano.", "andar"],
      ["Hidroginástica e natação", "ok", "A água tira o peso do corpo e alivia o inchaço.", "piscina nadar"],
      ["Alongamento e respiração", "ok", "Ajudam nas costas, no sono e na ansiedade.", "alongar relaxar"],
      ["Bicicleta parada", "ok", "Melhor que a de rua, porque não há risco de cair.", "ergométrica spinning"],
      ["Ioga e pilates para gestantes", "ok", "Avise que está grávida. Evite ficar muito tempo deitada de costas.", "yoga"],
      ["Dançar", "ok", "Leve, sem pulos nem giros rápidos.", "dança zumba"]
    ]],
    ["Com cuidado", "i-alert", [
      ["Musculação", "warn", "Carga leve e com profissional. Não prenda a respiração.", "academia peso treino"],
      ["Corrida", "warn", "Só se você já corria antes e a equipe liberou. Não é hora de começar.", "correr esteira"],
      ["Exercício deitada de costas", "warn", "No fim da gravidez, evite por mais que alguns minutos: pode dar tontura.", "abdominal"],
      ["Agachamento", "warn", "Sem peso e com apoio, se não doer.", "agachar pernas"]
    ]],
    ["Perigoso, não faça", "i-shield", [
      ["Esportes de contato", "no", "Futebol, basquete, luta e boxe: risco de pancada na barriga.", "futebol vôlei judô muay thai jiu-jitsu"],
      ["Atividades com risco de queda", "no", "Bicicleta em trilha, cavalo, surfe, ginástica, patins e esqui.", "bike cavalgada equitação skate moto escalada"],
      ["Mergulho com cilindro", "no", "Pode fazer mal ao bebê.", "mergulhar scuba"],
      ["Ioga ou treino em sala quente", "no", "O corpo esquenta demais.", "hot yoga calor"],
      ["Paraquedas e brinquedos radicais", "no", "Queda, tranco e pancada.", "montanha-russa parque tirolesa bungee"],
      ["Exercício em grande altitude", "no", "Acima de 1.800 metros, se você não mora em lugar alto.", "montanha"]
    ]]
  ]
};
var PG_ABAS = [["guias", "Guias"], ["comer", "Comer e beber"], ["tarefas", "Tarefas"], ["mexer", "Exercícios"], ["enxoval", "Enxoval"]];
var PG_TAG = { ok: "Pode", warn: "Com cuidado", no: "Não pode" };
var PG_FRASE = { enxoval: "O que comprar para a chegada do bebê.", guias: "Para você viver bem a gravidez.", comer: "O que pode e o que não pode comer e beber.", tarefas: "O que pode e o que não pode fazer no dia a dia.", mexer: "Exercícios que fazem bem e os que são perigosos." };
function itemPG(x) { return '<div class="pgi ' + x[1] + '"><div><b>' + x[0] + '</b><small>' + x[2] + '</small></div><span class="tag ' + x[1] + '">' + PG_TAG[x[1]] + '</span></div>'; }
function listaPG(aba, q) {
  var f = ui.pgF || "tudo", n = 0, h = PODE_G[aba].map(function (g) {
    var l = g[2].filter(function (x) { return (f === "tudo" || x[1] === f) && (!q || palavras(q).split(" ").every(function (w) { return palavras(x[0] + " " + x[2] + " " + x[3]).indexOf(w) >= 0; })); }); n += l.length;
    return l.length ? '<section class="block"><h2>' + g[0] + '</h2><div class="pgl">' + l.map(itemPG).join("") + '</div></section>' : "";
  }).join("");
  return n ? h : '<p class="empty">Não achei “' + esc(q || "") + '” nesta lista. Na dúvida, pergunte no pré-natal antes.</p>';
}
function viewPodeG(aba) {
  var c = { ok: 0, warn: 0, no: 0 }, f = ui.pgF || "tudo"; PODE_G[aba].forEach(function (g) { g[2].forEach(function (x) { c[x[1]]++; }); });
  var h = aba === "mexer" ? '<section class="hero"><h2>Posso me exercitar?</h2><p style="margin:0">Na maioria das gravidezes, <b>sim, e faz muito bem</b>. Pergunte antes no pré-natal. A meta é de 30 a 60 minutos por dia, num ritmo em que você ainda consegue conversar. Está começando? Comece com 5 a 10 minutos.</p></section>' : "";
  h += '<div class="pgbusca">' + ic("i-search") + '<input id="pgQ" type="search" placeholder="' + { comer: "Ex.: café, sushi, queijo", tarefas: "Ex.: gato, faxina, viajar", mexer: "Ex.: caminhada, corrida" }[aba] + '" aria-label="Procurar nesta lista" autocomplete="off"></div>';
  h += '<div class="pgf" role="group" aria-label="Filtrar">' + [["tudo", "Tudo", c.ok + c.warn + c.no], ["ok", "Pode", c.ok], ["warn", "Com cuidado", c.warn], ["no", "Não pode", c.no]].map(function (x) { return '<button type="button" class="' + x[0] + '" data-x="pgf:' + x[0] + '" aria-pressed="' + (x[0] === f) + '">' + x[1] + ' <small>' + x[2] + '</small></button>'; }).join("") + '</div>';
  h += '<div id="pgLista">' + listaPG(aba) + '</div>';
  if (aba === "mexer") h += '<section class="urg"><h2>Pare na hora e procure a equipe se tiver</h2><ul class="alg">' + ["Sangramento", "Perda de líquido", "Contrações com dor e ritmo", "Tontura ou desmaio", "Dor no peito", "Falta de ar antes de começar", "Dor de cabeça", "Fraqueza nos músculos", "Dor ou inchaço na panturrilha"].map(function (x) { return '<li>' + x + '</li>'; }).join("") + '</ul>' + SOS + '</section><section class="block"><h2>Antes de se exercitar</h2><ul class="gsteps"><li>Beba água e coma algo leve: não treine de estômago vazio.</li><li>Roupa fresca e tênis firme.</li><li>Fuja do calor, das 11 às 14 horas.</li></ul></section><p class="warnbox" style="margin:0">Pressão alta, colo do útero curto, placenta baixa, gêmeos, anemia forte ou problema no coração? Não comece sem a liberação da equipe.</p>';
  if (aba === "comer") h += '<p class="note" style="margin:0"><b>Já comeu algo da lista?</b> Um pouco, sem passar mal, dificilmente afeta o bebê. Conte no pré-natal. Febre, vômito ou diarreia: procure atendimento.</p>';
  if (aba === "tarefas") h += '<p class="note" style="margin:0"><b>Cansou, doeu ou a barriga endureceu?</b> Pare e descanse. Se não passar, ou se houver sangramento, vá à maternidade.</p>';
  return h + '<p class="fonte">Fontes: Caderneta Brasileira da Gestante (Ministério da Saúde), NHS (saúde pública do Reino Unido) e ACOG (obstetras dos Estados Unidos)' + (aba === "mexer" ? '' : '; a lista de chás e alguns cuidados do dia a dia são orientações gerais, sem lista oficial') + '. Se a sua equipe orientou diferente, siga a sua equipe.</p>';
}
function viewCuidadosG() {
  var a = ui.gCuid || "guias";
  return cabeca("pg:" + a, "Cuidados", PG_FRASE[a], '<nav class="subnav" aria-label="Opções desta parte">' + PG_ABAS.map(function (x) { return '<button type="button" data-x="pg:' + x[0] + '" aria-current="' + (x[0] === a ? "page" : "false") + '">' + (x[0] === "comer" ? "Comer" : x[1]) + '</button>'; }).join("") + '</nav>') +
    (a === "guias" ? '<section class="block"><h2>Pode ou não pode?</h2><div class="linhas">' + PG_ABAS.slice(1, 4).map(function (x, i) { return linha('data-x="pg:' + x[0] + '"', ["i-apple", "i-home", "i-steps"][i], x[1], PG_FRASE[x[0]]); }).join("") + '</div></section><section class="block"><h2>Para a chegada</h2><div class="linhas">' + linhaEnxoval() + '</div></section><section class="block"><h2>Guias</h2>' + gcards("gravidez") + '</section>' + notaG() : a === "enxoval" ? viewEnxoval() : viewPodeG(a));
}
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-x]"); if (!b) return; var p = b.dataset.x.split(":");
  if (p[0] === "pg") { ui.gCuid = p[1]; ui.pgF = null; if (sheet.dataset.tela === "guia" && !sheet.hidden) closeRec(); go("cuidados"); }
  else if (p[0] === "pgf") { ui.pgF = p[1]; var q = document.getElementById("pgQ").value; keepRender(); document.getElementById("pgQ").value = q; document.getElementById("pgLista").innerHTML = listaPG(ui.gCuid, q); }
});
document.addEventListener("input", function (e) { if (e.target.id === "pgQ") document.getElementById("pgLista").innerHTML = listaPG(ui.gCuid, e.target.value.trim()); });
