/* BabyLi: vídeo de palitinho das receitas.
   Nada é gravado: o texto de cada passo vira cenas (lerPasso) e cada cena é desenhada na hora no canvas. */
var VID = (function () {
  var W = 360, H = 270, BANC = 208, X = 222, TINTA = "#4b2b7f", ROXO = "#9b6fe0", PI = Math.PI;
  var c; // contexto do canvas em uso

  /* ---------- leitura das receitas ---------- */
  function sa(s) { // tira acentos sem mudar o tamanho (as posições continuam valendo)
    return s.toLowerCase().replace(/[à-ü]/g, function (x) { return x.normalize("NFD").charAt(0); });
  }
  function ha(t, re) { return re.test(t); }
  // [palavra, desenho, cor de fora, cor de dentro]
  var ALIM = [
    [/batatas?[- ]doces?/, "tub", "#c56a72", "#f0a35e"], [/batatas?|mandioquinhas?/, "tub", "#d9b36a", "#f3dc93"], [/inhame|\bcara\b|mandiocas?|gengibre|macaxeira/, "tub", "#9b7450", "#f5edd9"],
    [/cenouras?/, "raiz", "#f28c28", "#f7a24c"], [/beterrabas?/, "beter", "#a3245a", "#b93a70"], [/aboboras?|moranga/, "abob", "#e98a1f", "#f7b64a"],
    [/abobrinhas?|pepinos?|chuchus?/, "pepino", "#6fae45", "#d5e8a8"], [/berinjelas?/, "pepino", "#5d3178", "#efe3c0"], [/quiabos?|vagem|vagens/, "vagem", "#5fa03f", "#8cc463"],
    [/couve-flor/, "arv", "#f2ead2", "#f2ead2"], [/brocolis/, "arv", "#4f9a2f", "#6bb548"], [/couve|espinafre|folhas?|alface|agriao|repolho|escarola|salada/, "folha", "#3f8a35", "#5aa84c"],
    [/hortela|manjericao|salsinha|cheiro-verde|coentro|cebolinha|ervas?|oregano|louro|alecrim/, "erva", "#4a9a40", "#4a9a40"],
    [/tomates?-cereja|tomatinhos?/, "uva", "#e5483f", "#f28a7c"], [/tomates?|pimentao/, "fruta", "#e5483f", "#f07a6a"], [/\buvas?\b/, "uva", "#7b3fa0", "#c9a2dd"],
    [/bananas?/, "banana", "#f5cf3f", "#fbeeb4"], [/morangos?|acerolas?|frutas vermelhas|framboesa/, "morango", "#e0413f", "#f08078"], [/mirtilos?|acai|jabuticaba/, "uva", "#4a3a86", "#8f7fc4"],
    [/macas?\b/, "fruta", "#dd4b45", "#f7eec2"], [/\bperas?\b/, "fruta", "#b9cf5a", "#f6f0cd"], [/mamao|papaia/, "fruta", "#f2a03c", "#f58b45"], [/mangas?\b/, "fruta", "#f3a63a", "#f8c04e"],
    [/abacates?|guacamole/, "fruta", "#5b8a3a", "#cfe08a"], [/kiwis?/, "fruta", "#8a6a3f", "#9ccb4b"], [/laranjas?|tangerinas?|mexericas?/, "fruta", "#f59a23", "#fbb84c"], [/limao|limoes/, "fruta", "#8cc63f", "#d8ec9c"],
    [/melancias?/, "fatia", "#3f9a4a", "#ef5b5b"], [/melao/, "fatia", "#d9c25a", "#f7e6a6"], [/abacaxi/, "abacaxi", "#e2a62e", "#f8dc52"], [/goiabas?|pitayas?/, "fruta", "#a9c95a", "#f07a8a"],
    [/pessegos?|caquis?|ameixas?|nectarina/, "fruta", "#f08a4b", "#f7ab6a"], [/figos?|tamaras?|uvas?-passas?|passas/, "fruta", "#7a4468", "#d98a9a"], [/maracujas?/, "fruta", "#e8b52f", "#f6c945"],
    [/coxinhas da asa|frango|sobrecoxas?|galinha|moelas?|peru/, "frango", "#dfa96a", "#efd3a4"], [/figado/, "carne", "#7a2e25", "#94493c"], [/salmao/, "peixe", "#f29b7b", "#f7b89f"], [/camarao|camaroes/, "camarao", "#f28f77", "#f7ab98"],
    [/peixes?|tilapia|pescada|merluza|atum|sardinhas?/, "peixe", "#8fb3c9", "#f3ece0"], [/carnes?|patinho|musculo|acem|bifes?|lombo|hamburguer(es)?|almondegas?|ragu|porco|costela/, "carne", "#b5533f", "#a55c40"],
    [/ovos?|\bgemas?\b/, "ovo", "#f6dcc0", "#f7cf3d"], [/feijao-preto/, "graos", "#2e2320", "#4a3a35"], [/feijao|feijoes|lentilhas?/, "graos", "#7a452b", "#9a6245"], [/grao-de-bico|graos|homus/, "graos", "#dcb673", "#e8cc96"], [/ervilhas?/, "graos", "#7db544", "#98c966"],
    [/arroz|quinoa|risoto/, "graos", "#f4eedd", "#f8f3e6"], [/macarrao(zinho)?|espaguete|penne|parafusos?|talharim|lasanha|nhoque/, "massa", "#f0c75c", "#f4d684"], [/milho|polenta|fuba|flocao|cuscuz|pipoca/, "milho", "#f5c932", "#f8da66"],
    [/leite de coco|\bcoco\b/, "leite", "#fdfaf2", "#fdfaf2"], [/leite|creme de leite/, "leite", "#ffffff", "#fdfaf2"], [/iogurtes?|coalhada/, "pote", "#fbf6ea", "#fbf6ea"], [/ricota|queijos?|mucarela|parmesao|requeijao/, "queijo", "#f8d45c", "#fbe28c"],
    [/\bpao\b|\bpaes\b|torradas?|torradinhas|tortilhas?/, "pao", "#dca35c", "#f6e0b0"], [/cacau|chocolate|alfarroba/, "po", "#6b3f26", "#6b3f26"], [/canela|paprica|acafrao|cominho|curry|colorau/, "po", "#b8672c", "#b8672c"],
    [/aveia|granola|chia|gergelim/, "graos", "#e0c594", "#ecd9b2"], [/amendoim|castanhas?|nozes|amendoas?/, "graos", "#b97f45", "#cf9c66"], [/farinhas?|amido|maisena|polvilho|goma|tapioca|trigo|fermento|acucar/, "farinha", "#faf4e6", "#faf4e6"],
    [/manteiga/, "queijo", "#fbe07a", "#fbe07a"], [/cebolas?/, "cebola", "#d9a36c", "#fbf3e4"], [/\balho\b/, "cebola", "#f3ead8", "#fbf6ea"], [/cogumelos?/, "cogu", "#cfae8a", "#f1e4d0"],
    [/\bmel\b/, "pote", "#f0a92e", "#f0a92e"], [/azeite|oleo/, "azeite", "#d9c13a", "#d9c13a"], [/agua de coco|agua/, "agua", "#a9d8ee", "#c9e8f6"]
  ];
  var LIQ = { azeite: 1, agua: 1, leite: 1 }, LEGUME = { raiz: 1, beter: 1, abob: 1, pepino: 1, vagem: 1, arv: 1, folha: 1, milho: 1 }, FRUTA = { fruta: 1, banana: 1, morango: 1, uva: 1, fatia: 1, abacaxi: 1 }, FEC = { tub: 1, graos: 1, massa: 1 };
  function alimentos(txt) {
    var t = sa(txt).replace(/\bsem (?:sal|acucar|gluten|coar|leite)(?: e (?:sem )?(?:sal|acucar|leite))?|(?:do )?tamanho de um[a]? [a-z]+(?: grande)?|agua do cozimento/g, function (z) { return Array(z.length + 1).join("·"); }), out = [];
    ALIM.forEach(function (a) {
      var re = new RegExp("(^|[^a-z-])(" + a[0].source + ")(?![a-z])", "g"), m = re.exec(t);
      if (!m) return;
      t = t.replace(re, function (z) { return Array(z.length + 1).join("·"); }); // batata-doce não vira também batata
      out.push({ pos: m.index, tipo: a[1], cor: a[2], den: a[3], nome: m[2] });
    });
    return out.sort(function (a, b) { return a.pos - b.pos; });
  }
  function tempoDe(t) { // t sem acento
    var m = /(\d+ e \d+\/\d+|\d+(?: a \d+)?|\d+\/\d+) (minutos?|horas?)/.exec(t), s = "";
    if (m) s = m[1] + (/^min/.test(m[2]) ? " min" : /^1$|^\d\/\d$/.test(m[1]) ? " hora" : " horas") + (/de cada lado/.test(t) ? " cada lado" : "");
    else if (/durante a noite/.test(t)) s = "a noite toda";
    return s;
  }
  function grauDe(t) { var m = /(\d{2,3}) ?°/.exec(t); return m ? m[1] + " °C" : ""; }

  /* verbo → cena. v = [verbos, cena] ; cena pode ser função(trecho, estado) */
  function vaso(t, e) {
    if (/frigideira|dos dois lados|cada lado|colheradas/.test(t)) return "frigideira";
    if (/micro-ondas/.test(t)) return "micro";
    if (/\bforno\b/.test(t)) return "forno";
    if (/waffle/.test(t)) return "waffle";
    if (/panela|fogo|vapor|pressao|cuscuzeira|caldo/.test(t)) return "panela";
    return "";
  }
  function onde(t, e) { // onde se junta ou coloca
    if (e.vaso === "camadas") return "camadas";
    if (/forminhas|potinhos/.test(t)) return "forminhas";
    if (/\bforma\b|assadeira|refratario/.test(t)) return /cubra|camada|resto/.test(t) ? "camadas" : "forma";
    if (/\bpao\b|tortilha|sanduiche|alga|fatia/.test(t)) return "rechear";
    if (/papel-manteiga|papel-aluminio/.test(t)) return "pacote";
    if (/jarra|copo/.test(t)) return "jarra";
    if (/frigideira/.test(t)) return "frigideira";
    return e.vaso === "panela" || e.vaso === "frigideira" ? "junt_" + e.vaso : "juntar";
  }
  var VERBOS = [
    [/nao (?:use|adoce|troque|bata|substitui|precisa)|limite/, function (t) { return /limite|substitui/.test(t) ? "dica" : /precisa/.test(t) ? "servir" : "nao"; }],
    [/uvas e tomatinhos: sempre/, "cortar4"],
    [/lave|lavem/, "lavar"], [/de molho|hidrate|dissolva/, function (t) { return /dissolva/.test(t) ? "misturar" : "molho"; }],
    [/descarte|escorra|coe|coar/, "coar"], [/esprema|espremido/, "espremer"],
    [/descasque|retire a casca|retire cascas/, function (t) { return /laranja|tangerina|sementes d|abacaxi/.test(t) && !/descasque/.test(t) ? "tirar" : "descascar"; }],
    [/retire|tire|tirar|retirando|raspe/, function (t) { return /osso/.test(t) ? "conferir" : /espinha/.test(t) ? "conferir" : "tirar"; }],
    [/corte|cortar|pique|picando|fatie|rasgue|parta/, function (t) { return /\buvas?\b|tomatinhos/.test(t) && /4|quatro/.test(t) ? "cortar4" : "cortar"; }],
    [/rale/, "ralar"], [/desfie|desfiando|separe em lascas/, function (t, e, p) { return "desfiar"; }], [/conferindo|confira (?:cada|os ossinhos|as espinhas|cada lasca)/, "conferir"],
    [/confira|prove/, "provar"], [/teste/, "testar"],
    [/amasse|solte com garfo|raspar/, "amassar"], [/triture|processador/, "liquid"],
    [/bata/, function (t) { return /martelo/.test(t) ? "martelo" : /com (um )?garfo/.test(t) ? "batedor" : /\bovos?\b/.test(t) && !/liquidificador|leite|banana|goma|agua/.test(t) ? "batedor" : "liquid"; }],
    [/refogue|doure|grelhe|toste|estoure|chacoalhe/, function (t) { return /forno/.test(t) ? "forno" : /estoure|chacoalhe/.test(t) ? "panela" : /refogue/.test(t) && /panela|agua|caldo/.test(t) ? "panela" : "frigideira"; }],
    [/cozinhe|cozinhar|ferva|aqueca|derreta|engrosse|prepare|escalde|leve (?:o leite|ao fogo|a panela)|volte|faca a infusao/, function (t, e) {
      if (/volte ao forno/.test(t)) return "forno"; if (/^prepare o recheio/.test(t)) return ""; if (/tortilha|\bpao\b/.test(t)) return "frigideira";
      return vaso(t, e) || (e.vaso === "frigideira" && /firme|firmar|tampad|lado/.test(t) ? "frigideira" : "panela"); }],
    [/asse(?!m)|gratine|leve ao forno|leve ao micro-ondas/, function (t) { return vaso(t) === "micro" ? "micro" : vaso(t) === "waffle" ? "waffle" : "forno"; }],
    [/tampe/, function (t, e) { return e.vaso === "frigideira" ? "frigideira" : "panela"; }],
    [/destampe|descubra/, "forno"],
    [/desligue|fogo (?:ja )?desligado/, "desligar"],
    [/congele|gele(?!i)/, "geladeira"], [/leve a geladeira|geladeira/, "geladeira"],
    [/espere|deixe crescer|deixe descansar|deixe esfriar|descansar|reserve/, "esperar"],
    [/sove/, "sovar"], [/abra (?:\d+ )?(?:discos|bem fino|sobre|a massa|o disco|os discos)|abra pequenas|achate|(?:^|[.,] ?)abra,/, "rolo"],
    [/abra/, "cortar"],
    [/modele|faca (?:e asse|bolinh[a-z]*|rolinhos)|molde/, "modelar"],
    [/enrole/, "enrolar"], [/dobre|feche/, "dobrar"],
    [/empane|passe|mergulhe|molhe/, "empanar"],
    [/vire/, "frigideira"],
    [/quebre/, "ovo"],
    [/seque/, "secar"],
    [/espete|espetinhos|palitos alternando/, "espetar"],
    [/pincele/, "pincelar"],
    [/aperte|despeje|distribua|divida|arrume|forre|desenforme/, function (t, e) { return /colheradas|frigideira/.test(t) ? "frigideira" : /forminhas|potinhos/.test(t) ? "forminhas" : /copo|frutas/.test(t) ? "montar" : /tampe/.test(t) || e.vaso === "frigideira" && /despeje/.test(t) ? "frigideira" : "forma"; }],
    [/polvilhe|salpique|tempere|temperar|finalize/, function (t) { return /fio de azeite/.test(t) ? "regar" : "temperar"; }],
    [/regue|cubra com (?:\d+ )?(?:xicaras de )?(?:a )?agua|complete/, "regar"],
    [/recheie|espalhe/, function (t, e) { return e.vaso === "camadas" ? "camadas" : /frigideira/.test(t) ? "frigideira" : /assadeira|forma\b/.test(t) ? "forma" : "rechear"; }],
    [/faca camadas|em camadas|camadas/, "camadas"],
    [/monte|monta/, function (t) { return /camadas|refratario|embaixo/.test(t) ? "camadas" : /sanduiche/.test(t) ? "rechear" : "montar"; }],
    [/faca/, "frigideira"],
    [/cubra/, function (t, e) { return e.vaso === "camadas" ? "camadas" : /papel/.test(t) ? "forno" : "temperar"; }],
    [/misture|mexa|mexendo/, function (t, e, p) { return /frigideira/.test(t) ? "frigideira" : /jarra|suco/.test(t) ? "jarra" : /^mexendo/.test(p) ? (e.vaso === "forno" ? "forno" : "mex_" + (e.vaso === "frigideira" ? "frigideira" : "panela")) : /panela|ao molho/.test(t) ? "mex_panela" : "misturar"; }],
    [/junte|acrescente|coloque|colocando/, onde],
    [/separe|acompanhe/, "montar"], [/sirva|comece a oferecer|fique de olho|ofereca|servir|da para comer|de metade/, function (t) { return "servir"; }],
    [/use copinho/, "servir"], [/em um refratario/, "camadas"]
  ];
  var TODOS = new RegExp("(^|[^a-z-])(" + VERBOS.map(function (v) { return "(?:" + v[0].source + ")"; }).join("|") + ")(?![a-z])", "g");
  function qualVerbo(p) { for (var i = 0; i < VERBOS.length; i++) if (new RegExp("^(?:" + VERBOS[i][0].source + ")$").test(p)) return VERBOS[i][1]; return null; }

  function eCarne(x) { return /frango|carne|peixe/.test(x.tipo); }
  function noPratoVai(x) { return !LIQ[x.tipo] && !/^(po|erva|cebola|farinha)$/.test(x.tipo); }
  function lerPasso(txt, e) { // e = estado da receita: {foods, ult, vaso, mist}
    var t = sa(txt), m, ach = [], out = [];
    TODOS.lastIndex = 0; if (e.vaso === "camadas") e.vaso = ""; if (/^em um refratario/.test(t)) e.vaso = "camadas";
    while ((m = TODOS.exec(t))) {
      var ini = m.index + m[1].length; TODOS.lastIndex = ini + m[2].length;
      var antes = t.slice(Math.max(0, ini - 12), ini);
      if (/(\bsem|\bnao|para nao|antes de|\bde|\bpara|\bvai) $/.test(antes) && !/^nao/.test(m[2]) && !/^(temperar|molho|uvas)/.test(m[2])) continue; // "sem coar", "antes de servir"
      if (/^faca/.test(m[2]) && txt.charAt(ini + 2).toLowerCase() === "c") continue; // faca de cortar não é "faça"
      ach.push({ i: ini, p: m[2] });
    }
    ach.forEach(function (a, k) {
      var fim = k + 1 < ach.length ? ach[k + 1].i : t.length, ponto = t.slice(a.i, fim).search(/[.;](\s|$)/);
      var tr = t.slice(a.i, ponto > 0 && /geladeira|leve/.test(a.p) === false ? a.i + ponto : fim), orig = txt.slice(a.i, a.i + tr.length);
      var cena = qualVerbo(a.p); if (typeof cena === "function") cena = cena(tr, e, a.p);
      if (!cena) return;
      if (k + 1 < ach.length && /^\S+ (?:e|ou) $/.test(tr)) { var seg = t.slice(ach[k + 1].i).split(/[.;]/)[0]; if (alimentos(seg).length) orig += txt.slice(ach[k + 1].i, ach[k + 1].i + seg.length); } // "cozinhe e amasse a batata"
      var tudo = /\btudo\b|ingredientes|demais|os liquidos/.test(tr), f = alimentos(orig);
      if (tudo) f = e.foods.slice(0, 5);
      else if (/\blegumes?\b/.test(tr)) f = f.concat(e.foods.filter(function (x) { return LEGUME[x.tipo]; }).slice(0, 2));
      else if (!f.length && /\bfrutas?\b/.test(tr)) f = e.foods.filter(function (x) { return FRUTA[x.tipo]; }).slice(0, 4);
      var solido = f.filter(function (x) { return !LIQ[x.tipo] && x.tipo !== "po" && x.tipo !== "erva"; });
      if (/^(cortar|cortar4|descascar|ralar|tirar|amassar|desfiar|conferir|secar|lavar|frigideira|panela|forno)$/.test(cena) && solido.length) f = solido.concat(f.filter(function (x) { return solido.indexOf(x) < 0; }));
      var herd = !f.length || (!solido.length && /^(cortar|descascar|ralar|tirar|amassar|desfiar|panela|frigideira|forno)$/.test(cena));
      if (herd) f = f.concat(e.ult.length ? e.ult : e.foods.slice(0, 1));
      else f = f.slice(0, 5);
      var carne = /^(desfiar|conferir)$/.test(cena) && !f.some(eCarne) && e.foods.filter(eCarne)[0]; if (carne) { f = [carne]; herd = false; solido = f; }
      if (/^(servir|montar|regar|provar)$/.test(cena) && !(e.massa && herd)) { e.foods.forEach(function (x) { if (f.length < 4 && f.indexOf(x) < 0 && noPratoVai(x) && !f.some(function (y) { return y.cor === x.cor; })) f.push(x); }); if (cena !== "regar" && f.some(noPratoVai)) f = f.filter(noPratoVai); }
      if (!f.length) f = [{ tipo: "tub", cor: "#e8b866", den: "#f3dc93", nome: "" }];
      var b = { cena: cena, f: f, novo: !herd, tempo: tempoDe(k === 0 ? t.slice(0, a.i) + tr : tr), grau: grauDe(tr), t: tr, ini: a.i, fim: fim, mist: e.mist };
      if (/^mex_/.test(cena)) { b.cena = cena.slice(4); b.mexe = 1; }
      if (/^junt_/.test(cena)) { b.cena = cena.slice(5); b.cai = 1; if (/agua|caldo|leite|molho/.test(tr)) b.cena = "panela"; }
      if (/mex(endo|a)\b|refogue/.test(tr)) b.mexe = 1;
      b.vira = /dos dois lados|cada lado|\bvire|virando|discos|colheradas/.test(tr);
      b.tampa = /tampe|tampad|fogo baixo por|coberto|estoure/.test(tr);
      b.modo = /pressao/.test(tr) ? "pressao" : /vapor|cuscuzeira/.test(tr) ? "vapor" : "";
      if (/^(panela|frigideira|forno|micro)$/.test(b.cena)) { if (!b.modo && b.cai && e.modo === "pressao") b.modo = ""; e.vaso = b.cena; }
      if (/^(liquid|misturar|batedor|amassar|juntar|molho|jarra)$/.test(b.cena)) { e.vaso = ""; }
      if (b.cena === "liquid" || b.cena === "misturar" || b.cena === "batedor" || b.cena === "amassar" || b.cena === "jarra") { e.mist = b.mist = media(f, e.mist && herd ? e.mist : null); e.massa = 1; }
      if (!b.mist) b.mist = media(f);
      b.massa = !!e.massa && (herd || !solido.length);
      if (solido.length) e.ult = solido.slice(0, 3);
      b.dur = Math.max(3.2, Math.min(5.6, 2.2 + orig.length * .035));
      out.push(b);
    });
    // junta cenas iguais seguidas e tira repetição que só atrapalha
    var j = []; out.forEach(function (b) { var u = j[j.length - 1]; if (u && u.cena === b.cena && !b.cai && !b.vira) { u.fim = b.fim; u.dur = Math.min(6, u.dur + 1); u.tempo = u.tempo || b.tempo; u.grau = u.grau || b.grau; u.mexe = u.mexe || b.mexe; u.tampa = u.tampa || b.tampa; u.modo = u.modo || b.modo; if (b.novo) b.f.forEach(function (x) { if (u.f.length < 5 && !u.f.some(function (y) { return y.cor === x.cor; })) u.f.push(x); }); } else j.push(b); });
    if (!j.length) j.push({ cena: "dica", f: e.ult.length ? e.ult : e.foods.slice(0, 1), t: t, ini: 0, fim: t.length, dur: 4, mist: e.mist || "#f3dc93", tempo: "", grau: "" });
    j[0].ini = 0; for (var i = 0; i < j.length; i++) j[i].fim = i + 1 < j.length ? j[i + 1].ini : txt.length;
    return j;
  }
  function roteiro(r) { // todas as cenas: [{passo, ...}]
    var foods = [], v = {};
    r.i.concat(r.i.length ? [] : [r.n]).forEach(function (x) { alimentos(x).forEach(function (a) { if (!v[a.tipo + a.cor]) { v[a.tipo + a.cor] = 1; foods.push(a); } }); });
    if (!foods.length) foods = alimentos(r.n);
    if (!foods.length) foods = [{ tipo: "fruta", cor: "#dd4b45", den: "#f7eec2", nome: "" }];
    var e = { foods: foods, ult: [foods.filter(noPratoVai)[0] || foods[0]], vaso: "", mist: null }, out = [{ cena: "inicio", passo: 0, f: foods.slice(0, 7), dur: 3.6, tempo: "", grau: "" }];
    r.p.forEach(function (p, k) { lerPasso(p, e).forEach(function (b) { b.passo = k + 1; b.beb = r.t === "bebida"; out.push(b); }); });
    out.push({ cena: "pronto", passo: r.p.length + 1, f: foods, dur: 4.4, tempo: "", grau: "", beb: r.t === "bebida" });
    out.forEach(function (b) { b.idade = r.f; b.r = r; });
    return out;
  }

  /* ---------- cores e traço ---------- */
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function hx(a) { return "#" + a.map(function (x) { x = Math.max(0, Math.min(255, Math.round(x))); return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function esc2(h, k) { return hx(rgb(h).map(function (x) { return k < 0 ? x * (1 + k) : x + (255 - x) * k; })); }
  function media(f, junto) {
    var s = [0, 0, 0], n = 0;
    f.forEach(function (x) { if (x.tipo === "agua" || x.tipo === "azeite" || x.tipo === "cebola") return; var p = x.tipo === "farinha" || x.tipo === "leite" || x.tipo === "pote" ? .5 : 1; rgb(x.den).forEach(function (v, i) { s[i] += v * p; }); n += p; });
    if (junto) { rgb(junto).forEach(function (v, i) { s[i] += v * 1.5; }); n += 1.5; }
    return n ? hx(s.map(function (v) { return v / n; })) : "#f3e3b8";
  }
  function lin(x1, y1, x2, y2, cor, w) { c.strokeStyle = cor; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  function pinta(f, s, w) { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w || 2; c.stroke(); } }
  function elip(x, y, rx, ry, f, s, w) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, 2 * PI); pinta(f, s, w); }
  function circ(x, y, r, f, s, w) { elip(x, y, r, r, f, s, w); }
  function ret(x, y, w, h, r, f, s, lw) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); pinta(f, s, lw); }
  var P2 = {};
  function des(d, f, s, w) { var p = c.svg ? d : P2[d] || (P2[d] = new Path2D(d)); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w || 2; c.stroke(p); } }
  function em(x, y, rot, s, fn) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); fn(); c.restore(); }
  function txt(s, x, y, t, cor, al) { c.font = "700 " + t + "px Figtree, system-ui, sans-serif"; c.textAlign = al || "center"; c.textBaseline = "middle"; c.fillStyle = cor || TINTA; c.fillText(s, x, y); }
  function lim(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function sua(x) { x = lim(x); return x * x * (3 - 2 * x); }
  function vai(t, v) { return Math.sin(t * v); }
  function acaso(i) { var x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); }

  /* ---------- alimentos ---------- */
  function com(a, x, y, s, rot) {
    var k = a.cor, d = a.den, o = esc2(k, -.28);
    em(x, y, rot, s, function () {
      switch (a.tipo) {
        case "raiz": des("M-16 -5 Q-18 0 -14 5 Q6 7 20 1 Q6 -8 -16 -5Z", k, o); lin(-6, -4, -5, 0, o, 1.4); lin(2, -4, 3, 0, o, 1.4); des("M-15 0 Q-24 -8 -27 -3 M-15 0 Q-26 0 -27 3 M-15 0 Q-22 8 -26 8", null, "#4a9a40", 3); break;
        case "beter": circ(0, 2, 11, k, o); des("M0 13 L1 19", null, k, 3); des("M0 -8 Q-8 -20 -9 -20 M0 -8 Q0 -20 2 -22 M0 -8 Q8 -18 11 -18", null, "#4a9a40", 3.4); break;
        case "tub": des("M-16 1 Q-16 -11 0 -10 Q17 -10 16 2 Q14 12 -2 11 Q-16 11 -16 1Z", k, o); circ(-6, -2, 1.2, o); circ(5, 3, 1.2, o); circ(7, -4, 1, o); break;
        case "abob": elip(0, 2, 17, 13, k, o); elip(0, 2, 8, 13, null, o, 1.4); ret(-2.5, -17, 5, 8, 2, "#6b8a3a"); break;
        case "pepino": ret(-19, -6, 38, 13, 6.5, k, o); lin(-12, -2, 10, -2, esc2(k, .35), 2); circ(-19, 0, 2.4, "#4a7a30"); break;
        case "vagem": [-5, 1, 7].forEach(function (yy, i) { des("M-17 " + yy + " Q0 " + (yy - 7) + " 17 " + (yy - 1), null, i % 2 ? d : k, 4.4); }); break;
        case "arv": lin(0, 3, 0, 14, esc2(k, .45), 7); circ(-8, 0, 7.5, k, o, 1.4); circ(8, 0, 7.5, k, o, 1.4); circ(0, -6, 9, k, o, 1.4); circ(-3, -7, 1.7, esc2(k, .4)); circ(5, -2, 1.7, esc2(k, .4)); break;
        case "folha": des("M0 15 Q-19 4 -11 -9 Q-5 -17 0 -14 Q7 -18 12 -9 Q18 5 0 15Z", k, o); des("M0 17 V-8 M0 6 L-7 0 M0 1 L7 -5", null, esc2(k, .5), 1.6); break;
        case "erva": des("M0 14 Q-1 0 1 -10", null, o, 2); [[-6, 4], [6, 1], [-6, -5], [6, -8], [0, -13]].forEach(function (p) { elip(p[0], p[1], 5.4, 3.6, k); }); break;
        case "uva": circ(-7, 0, 7, k, o, 1.4); circ(7, -1, 7, k, o, 1.4); circ(0, 8, 7, k, o, 1.4); circ(-9, -2, 1.7, "#ffffff"); circ(5, -3, 1.7, "#ffffff"); des("M0 -4 Q0 -10 4 -13", null, "#4a9a40", 2.4); break;
        case "banana": des("M-17 -7 Q-9 13 14 7 Q18 5 17 1 Q0 4 -10 -10 Q-15 -13 -17 -7Z", k, o); circ(-14, -9, 2.4, "#7a5a2a"); break;
        case "morango": des("M-11 -5 Q0 -11 11 -5 Q11 7 0 14 Q-11 7 -11 -5Z", k, o); des("M-8 -8 L0 -5 L8 -8 L0 -13Z", "#4a9a40"); [[-4, 0], [4, 0], [0, 6]].forEach(function (p) { circ(p[0], p[1], 1.1, "#fbe28c"); }); break;
        case "fruta": circ(0, 1, 12, k, o); elip(-4, -4, 2.6, 4, "rgba(255,255,255,.45)"); lin(0, -10, 1, -16, "#7a5a2a", 2.4); elip(6, -15, 5, 2.6, "#4a9a40"); break;
        case "fatia": c.beginPath(); c.arc(0, -7, 19, 0, PI); c.closePath(); pinta(d, k, 4.5); [[-7, 0], [0, 3], [7, 0]].forEach(function (p) { elip(p[0], p[1], 1.2, 2, "#4a3020"); }); break;
        case "abacaxi": elip(0, 4, 10, 13, k, o); lin(-7, -2, 7, 10, o, 1.2); lin(7, -2, -7, 10, o, 1.2); des("M0 -8 L-8 -18 L-2 -14 L0 -22 L2 -14 L8 -18Z", "#4a9a40"); break;
        case "frango": des("M-15 -3 Q-13 -14 1 -11 Q10 -8 9 0 Q4 11 -7 9 Q-16 7 -15 -3Z", k, o); lin(8, 1, 17, 6, "#fbf3e4", 5); circ(18, 4, 3, "#fbf3e4"); circ(17, 8, 3, "#fbf3e4"); break;
        case "carne": des("M-16 2 Q-17 -10 -3 -10 Q6 -12 14 -6 Q19 2 11 8 Q-2 13 -11 9 Q-16 8 -16 2Z", k, o); des("M-9 0 Q-2 -6 4 -1 Q8 2 12 -2", null, "#f3d7c5", 2.2); break;
        case "peixe": des("M-16 0 Q-4 -13 12 0 Q-4 13 -16 0Z M10 0 L20 -8 L20 8Z", k, o); circ(-9, -2, 1.7, "#27163f"); des("M-3 -5 Q0 0 -3 5", null, o, 1.4); break;
        case "camarao": des("M10 -8 Q-12 -12 -11 2 Q-9 12 4 10", null, k, 7); circ(9, -8, 1.3, "#27163f"); break;
        case "ovo": elip(0, 0, 9.5, 12, k, o, 1.6); elip(-3, -4, 2, 3.4, "rgba(255,255,255,.6)"); break;
        case "graos": case "po": case "milho":
          if (a.tipo === "milho" && !/polenta|fuba|flocao|cuscuz/.test(a.nome)) { elip(0, 0, 8, 15, k, o, 1.4); for (var i = 0; i < 9; i++) circ(-4 + (i % 3) * 4, -8 + Math.floor(i / 3) * 7, 1.6, esc2(k, -.18)); des("M-8 0 Q-13 12 0 16 Q13 12 8 0 Q6 12 0 14 Q-6 12 -8 0Z", "#6fae45"); break; }
          elip(0, -1, 14, 6, k); for (var g = 0; g < 9; g++) elip(-10 + g * 2.5, -3 - 3 * Math.sin(g / 8 * PI) + acaso(g) * 3, a.tipo === "po" ? 1 : 2.4, a.tipo === "po" ? 1 : 1.7, g % 2 ? d : esc2(k, -.15)); des("M-16 -1 H16 Q14 13 0 13 Q-14 13 -16 -1Z", "#ffffff", "#b9a3dd"); break;
        case "massa": for (var q = 0; q < 6; q++) em(-9 + (q % 3) * 9, -5 + Math.floor(q / 3) * 10, .5 - q * .3, 1, function () { ret(-6, -3, 12, 6, 3, k, o, 1.2); lin(-2, -3, 0, 3, o, 1); }); break;
        case "leite": ret(-8, -7, 16, 21, 2, "#ffffff", "#8fa8d8"); des("M-8 -7 L0 -15 L8 -7Z", "#dfe8fb", "#8fa8d8"); ret(-8, 0, 16, 6, 0, "#a9c1f0"); break;
        case "pote": des("M-11 -8 H11 L8 12 H-8Z", "#ffffff", "#b9a3dd"); elip(0, -8, 11, 3.4, k, "#b9a3dd", 1.6); break;
        case "queijo": des("M-15 7 L-15 -2 L12 -9 L15 -2 L15 7Z", k, o, 1.6); circ(-6, 2, 2.2, o); circ(4, 0, 1.8, o); circ(9, 4, 1.4, o); break;
        case "pao": des("M-13 12 V-3 Q-19 -13 -7 -13 H7 Q19 -13 13 -3 V12Z", d, k, 3.4); break;
        case "farinha": des("M-11 13 L-10 -10 H10 L11 13Z", "#fbf6ea", "#c9ac7a"); ret(-6, -4, 12, 9, 2, "#e8d2a4"); des("M-10 -10 L-7 -15 H7 L10 -10Z", "#f0e4c8", "#c9ac7a"); break;
        case "cebola": des("M0 -13 Q3 -7 9 -4 Q15 4 7 11 Q0 14 -7 11 Q-15 4 -9 -4 Q-3 -7 0 -13Z", k, o, 1.6); des("M-3 -6 Q-8 3 -3 11 M3 -6 Q8 3 3 11", null, o, 1); break;
        case "cogu": ret(-4, 0, 8, 12, 3, d, o, 1.4); des("M-13 2 Q-12 -12 0 -12 Q12 -12 13 2Z", k, o, 1.6); break;
        case "azeite": ret(-6, -5, 12, 19, 3, k, o, 1.6); ret(-2.5, -14, 5, 9, 1, k, o, 1.4); ret(-3, -17, 6, 4, 1, "#6b4a2a"); break;
        case "agua": des("M-9 -11 H9 L7 12 H-7Z", "#eaf7fd", "#8fb8d4"); des("M-8 -4 H8 L6.6 11 H-6.6Z", k); break;
        default: circ(0, 0, 11, k, o);
      }
    });
  }
  function cubo(x, y, w, cor, rot) { em(x, y, rot || 0, 1, function () { ret(-w / 2, -w / 2 + 1.4, w, w, 2.4, esc2(cor, -.3)); ret(-w / 2, -w / 2, w, w, 2.4, cor); }); }
  function pedacos(b, x, y, larg, n, w) { for (var i = 0; i < n; i++) { var f = b.f[i % b.f.length]; cubo(x - larg / 2 + acaso(i) * larg, y - acaso(i + 40) * 7, w || 7, b.massa ? b.mist : f.den, acaso(i + 9) * 3); } }

  /* o mesmo desenho do alimento, mas em SVG (usado nas imagens das receitas): finge ser um canvas e anota os traços */
  function papel() {
    var o = "", d = "", x = 0, y = 0, pil = [0], ult = "";
    function n(v) { return Math.round(v * 100) / 100; }
    function vai2(l, a, b) { d += l + n(a) + " " + n(b); x = a; y = b; }
    var S = { svg: 1, beginPath: function () { d = ""; }, moveTo: function (a, b) { vai2("M", a, b); }, lineTo: function (a, b) { vai2("L", a, b); }, closePath: function () { d += "Z"; },
      quadraticCurveTo: function (a, b, e, f) { d += "Q" + n(a) + " " + n(b) + " " + n(e) + " " + n(f); x = e; y = f; },
      arcTo: function (a, b, e, f, r) { var i = Math.max(Math.abs(a - x), Math.abs(b - y)) || 1, j = Math.max(Math.abs(e - a), Math.abs(f - b)) || 1; S.lineTo(a - (a - x) / i * r, b - (b - y) / i * r); S.quadraticCurveTo(a, b, a + (e - a) / j * r, b + (f - b) / j * r); },
      ellipse: function (a, b, rx, ry, _, i, f) { if (f - i > 6.28) d += "M" + n(a - rx) + " " + n(b) + "a" + n(rx) + " " + n(ry) + " 0 1 0 " + n(2 * rx) + " 0a" + n(rx) + " " + n(ry) + " 0 1 0 " + n(-2 * rx) + " 0Z"; else d += "M" + n(a + rx * Math.cos(i)) + " " + n(b + ry * Math.sin(i)) + "A" + n(rx) + " " + n(ry) + " 0 " + (f - i > PI ? 1 : 0) + " 1 " + n(a + rx * Math.cos(f)) + " " + n(b + ry * Math.sin(f)); },
      arc: function (a, b, r, i, f) { S.ellipse(a, b, r, r, 0, i, f); },
      fill: function (p) { ult = p || d; o += '<path d="' + ult + '" fill="' + S.fillStyle + '"/>'; },
      stroke: function (p) { p = p || d; var s = ' stroke="' + S.strokeStyle + '" stroke-width="' + S.lineWidth + '"/>'; if (ult === p && o.slice(-2) === "/>") o = o.slice(0, -2) + s; else o += '<path d="' + p + '" fill="none"' + s; ult = ""; },
      save: function () { pil.push(0); }, restore: function () { for (var k = pil.pop(); k > 0; k--) o += "</g>"; ult = ""; } };
    function tr(t) { pil[pil.length - 1]++; o += '<g transform="' + t + '">'; ult = ""; }
    S.translate = function (a, b) { tr("translate(" + n(a) + " " + n(b) + ")"); }; S.rotate = function (r) { if (r) tr("rotate(" + n(r * 180 / PI) + ")"); }; S.scale = function (a, b) { if (a !== 1 || b !== 1) tr("scale(" + n(a) + " " + n(b) + ")"); };
    S.fim = function () { return o; }; return S;
  }
  var GUARD = {};
  function comidaSVG(a) { var k = a.tipo + a.cor + a.den + (a.tipo === "milho" ? a.nome : ""), antes = c; if (GUARD[k]) return GUARD[k]; c = papel(); com(a, 0, 0, 1, 0); GUARD[k] = '<g stroke-linecap="round" stroke-linejoin="round">' + c.fim() + '</g>'; c = antes; return GUARD[k]; }

  /* ---------- palitinho ---------- */
  function boneco(x, t, o) {
    o = o || {}; var r = Math.sin(t * 2.2) * 1.2, hy = 92 + r;
    lin(x, hy + 18, x, 250, TINTA, 5);
    // avental
    c.beginPath(); c.moveTo(x - 10, 134 + r); c.lineTo(x + 10, 134 + r); c.lineTo(x + 19, 216); c.lineTo(x - 19, 216); c.closePath(); pinta(ROXO);
    lin(x - 9, 134 + r, x - 4, 118 + r, ROXO, 3); lin(x + 9, 134 + r, x + 4, 118 + r, ROXO, 3);
    des2coracao(x, 152 + r, "#ffffff");
    circ(x, hy, 21, "#fff8f2", TINTA, 4);
    // rosto
    var ol = o.olha || 0, pisca = (t % 3.4) < .13;
    [-7, 8].forEach(function (d) { if (pisca) lin(x + d + ol * 3 - 2.5, hy - 1, x + d + ol * 3 + 2.5, hy - 1, TINTA, 2.4); else circ(x + d + ol * 3, hy - 1 + (o.baixo ? 1.5 : 0), 2.5, TINTA); });
    circ(x - 11 + ol * 3, hy + 6, 3.2, "#f7b6c8"); circ(x + 13 + ol * 3, hy + 6, 3.2, "#f7b6c8");
    if (o.boca === "o") circ(x + 1 + ol * 3, hy + 9, 3, TINTA);
    else if (o.boca === "nao") { c.beginPath(); c.arc(x + 1 + ol * 3, hy + 12, 5, PI * 1.15, PI * 1.85); pinta(null, TINTA, 2.6); }
    else { c.beginPath(); c.arc(x + 1 + ol * 3, hy + 4, 7, PI * .15, PI * .85); pinta(null, TINTA, 2.6); }
    // chapéu
    circ(x - 11, hy - 28, 10, "#ffffff", TINTA, 2.6); circ(x + 11, hy - 28, 10, "#ffffff", TINTA, 2.6); circ(x, hy - 34, 12, "#ffffff", TINTA, 2.6);
    ret(x - 16, hy - 27, 32, 12, 2, "#ffffff"); lin(x - 16, hy - 25, x - 16, hy - 15, TINTA, 2.6); lin(x + 16, hy - 25, x + 16, hy - 15, TINTA, 2.6); lin(x - 17, hy - 15, x + 17, hy - 15, ROXO, 5);
  }
  function des2coracao(x, y, cor) { em(x, y, 0, 1, function () { des("M0 5 Q-8 -1 -5 -5 Q-2 -7 0 -3 Q2 -7 5 -5 Q8 -1 0 5Z", cor); }); }
  function braco(x, lado, hx1, hy1) { // cotovelo por cálculo de duas hastes
    var sx = x, sy = 126, L = 52, dx = hx1 - sx, dy = hy1 - sy, d = Math.sqrt(dx * dx + dy * dy), max = L * 2 - .5;
    var a = L; if (d > max) a = d / 2 + .3;
    var h = Math.sqrt(Math.max(0, a * a - d * d / 4)), mx = sx + dx / 2, my = sy + dy / 2, nx = -dy / (d || 1), ny = dx / (d || 1);
    if (ny < 0) { nx = -nx; ny = -ny; } if (lado) { if (nx * lado < 0 && Math.abs(ny) < .5) { nx = -nx; ny = -ny; } }
    c.strokeStyle = TINTA; c.lineWidth = 5; c.beginPath(); c.moveTo(sx, sy); c.lineTo(mx + nx * h, my + ny * h); c.lineTo(hx1, hy1); c.stroke();
    circ(hx1, hy1, 5.2, "#fff8f2", TINTA, 3);
  }
  function crianca(x, y, t, idade, come) { // sempre sentada; bebê no cadeirão
    var bebe = idade < 24, r = bebe ? 17 : 18, mast = Math.abs(Math.sin(t * 6));
    if (bebe) { ret(x - 22, y - 26, 44, 60, 10, "#d9c4f7", "#b18be8"); lin(x - 20, y + 34, x - 28, y + 78, "#b18be8", 5); lin(x + 20, y + 34, x + 28, y + 78, "#b18be8", 5); }
    else { ret(x + 14, y - 14, 8, 60, 3, "#d9a86c"); ret(x - 18, y + 42, 40, 7, 3, "#d9a86c"); lin(x - 14, y + 48, x - 14, y + 78, "#c18f54", 5); lin(x + 18, y + 48, x + 18, y + 78, "#c18f54", 5); }
    lin(x, y, x, y + 36, TINTA, 4.5);
    lin(x, y + 36, x - 14, y + 42, TINTA, 4.5); lin(x - 14, y + 42, x - 16, y + 58, TINTA, 4.5);
    circ(x, y - 18, r, "#fff8f2", TINTA, 3.6);
    if (bebe) des("M" + x + " " + (y - 35) + " q6 -8 0 -9 q-5 1 -2 5", null, TINTA, 2.6); else { des("M" + (x - 15) + " " + (y - 26) + " Q" + x + " " + (y - 44) + " " + (x + 15) + " " + (y - 26) + " Q" + x + " " + (y - 33) + " " + (x - 15) + " " + (y - 26) + "Z", TINTA); }
    circ(x - 8, y - 19, 2.2, TINTA); circ(x + 4, y - 19, 2.2, TINTA); circ(x - 11, y - 13, 2.8, "#f7b6c8"); circ(x + 8, y - 13, 2.8, "#f7b6c8");
    if (come) elip(x - 2, y - 10, 3.6, 1.2 + mast * 2.8, "#d9536f"); else { c.beginPath(); c.arc(x - 2, y - 14, 6, .3, PI - .3); pinta(null, TINTA, 2.4); }
    c.beginPath(); c.moveTo(x - 9, y + 1); c.lineTo(x + 9, y + 1); c.quadraticCurveTo(x + 9, y + 17, x, y + 17); c.quadraticCurveTo(x - 9, y + 17, x - 9, y + 1); pinta("#ffd7e4", "#e79ab5", 1.6);
    return { x: x - 20, y: y - 10 };
  }

  /* ---------- cozinha ---------- */
  function fundo() {
    c.fillStyle = "#f6effe"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#ebdffb"; c.lineWidth = 1.5; c.beginPath();
    for (var y = 24; y < BANC; y += 30) { c.moveTo(0, y); c.lineTo(W, y); for (var x = (y / 30 | 0) % 2 ? 22 : 44; x < W; x += 44) { c.moveTo(x, y); c.lineTo(x, y + 30); } } c.stroke();
    ret(18, 22, 62, 62, 8, "#ffffff"); ret(23, 27, 52, 52, 5, "#cfe9f8"); circ(62, 40, 7, "#ffe08a"); lin(49, 27, 49, 79, "#ffffff", 4); lin(23, 53, 75, 53, "#ffffff", 4); ret(14, 82, 70, 7, 3, "#e3d3f8");
  }
  function bancada() { ret(-4, BANC, W + 8, 14, 4, "#ffffff", "#d9c4f7", 2); c.fillStyle = "#e5d5fa"; c.fillRect(0, BANC + 14, W, H); [90, 180, 270].forEach(function (x) { lin(x, BANC + 18, x, H, "#d3bdf3", 2); }); [45, 135, 225, 315].forEach(function (x) { ret(x - 10, BANC + 26, 20, 5, 2.5, "#b18be8"); }); }
  function selo(b, t) { // tempo e temperatura, exatamente como está na receita
    var y = 34, s = [b.grau && ["g", b.grau], b.tempo && ["t", b.tempo]].filter(Boolean);
    s.forEach(function (z) {
      c.font = "700 15px Figtree, system-ui, sans-serif"; var w = c.measureText(z[1]).width + 44, x = W - 66 - w;
      ret(x, y - 15, w, 30, 15, "#ffffff", "#c9adf2", 2);
      if (z[0] === "t") { circ(x + 17, y, 8.5, "#f6effe", TINTA, 2); lin(x + 17, y, x + 17 + Math.sin(t * 4) * 6, y - Math.cos(t * 4) * 6, TINTA, 1.8); lin(x + 17, y, x + 17 + Math.sin(t / 3) * 4, y - Math.cos(t / 3) * 4, TINTA, 1.8); }
      else { ret(x + 14.5, y - 9, 5, 13, 2.5, "#ffffff", "#d9536f", 1.6); circ(x + 17, y + 6, 4.5, "#d9536f"); lin(x + 17, y + 4, x + 17, y - 4, "#d9536f", 2); }
      txt(z[1], x + 32, y + 1, 15, TINTA, "left"); y += 36;
    });
  }
  function vapor(x, y, t, n) { for (var i = 0; i < (n || 3); i++) { var p = (t * .55 + i / (n || 3)) % 1, px = x + (i - ((n || 3) - 1) / 2) * 16; c.globalAlpha = Math.sin(p * PI) * .6; des2vap(px + Math.sin(t * 2 + i) * 3, y - p * 34); c.globalAlpha = 1; } }
  function des2vap(x, y) { em(x, y, 0, 1, function () { des("M0 8 Q-5 3 0 -1 Q5 -5 0 -10", null, "#b9a9d6", 3.4); }); }
  function fogo(x, t, larg) { ret(x - 46, BANC - 7, 92, 9, 3, "#57506b"); for (var i = -2; i <= 2; i++) { var h = 8 + Math.sin(t * 13 + i * 2) * 2.4, px = x + i * (larg || 11); c.beginPath(); c.moveTo(px - 4, BANC - 7); c.quadraticCurveTo(px - 4, BANC - 7 - h * .6, px, BANC - 7 - h); c.quadraticCurveTo(px + 4, BANC - 7 - h * .6, px + 4, BANC - 7); pinta("#5aa9f0"); } }
  function tabua(x, y, w) { ret(x - w / 2, y - 6, w, 8, 3, "#d9a86c", "#b98748", 1.6); }
  function tigelaT(x, y, w, cor) { elip(x, y, w, w * .2, "#f3ecfb", "#b18be8", 2.4); if (cor) elip(x, y + 1, w - 5, w * .2 - 2.4, cor); }
  function tigelaF(x, y, w, h) { c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + w * .4, x + w, y); c.quadraticCurveTo(x + w * .85, y + h, x + w * .4, y + h); c.lineTo(x - w * .4, y + h); c.quadraticCurveTo(x - w * .85, y + h, x - w, y); pinta("#ffffff", "#b18be8", 2.4); c.beginPath(); c.moveTo(x - w * .86, y + h * .5); c.quadraticCurveTo(x, y + h * .5 + w * .36, x + w * .86, y + h * .5); pinta(null, "#d9c4f7", 4); }
  function garfo(x, y, rot, s) { em(x, y, rot, s || 1, function () { lin(0, -40, 0, 0, "#8f8aa3", 4); lin(-6, 0, 6, 0, "#8f8aa3", 3.4); [-6, -2, 2, 6].forEach(function (d) { lin(d, 0, d, 12, "#8f8aa3", 2.2); }); }); }
  function colher(x, y, rot, cor, s) { em(x, y, rot, s || 1, function () { lin(0, -44, 0, 0, "#c18f54", 4.6); elip(0, 5, 6.5, 9, "#d9a86c", "#b98748", 1.4); if (cor) elip(0, 4, 4.6, 6, cor); }); }
  function faca(x, y, rot) { em(x, y, rot, 1, function () { des("M-4 -6 L40 -6 Q44 4 34 8 L-4 8Z", "#dfe3ee", "#8f8aa3", 1.8); ret(-26, -6, 24, 9, 4, "#5b3d8f"); }); }
  function cai(b, t, x, yTopo, yFim, so) { // ingredientes caindo da mão, um a um, em ciclo
    var fs = b.f.slice(0, 5), n = fs.length, ciclo = Math.max(1.1 * n, 1.6), q = (t % ciclo) / ciclo * n, i = Math.min(n - 1, q | 0), p = q - i, f = fs[i];
    var y = yTopo + (yFim - yTopo) * sua(lim((p - .3) / .55));
    if (p < .9) { if (LIQ[f.tipo]) { com(f, x - 10, yTopo - 6, 1, -1.9 * sua(p * 4) * (p < .8 ? 1 : 0)); if (p > .25 && p < .8) lin(x - 26, yTopo - 2, x - 26, yFim, f.den, 4.5); } else if (f.tipo === "po" || f.tipo === "erva") { for (var k = 0; k < 7; k++) circ(x - 12 + acaso(k) * 24, yTopo + ((t * 1.6 + acaso(k + 5)) % 1) * (yFim - yTopo), 1.8, f.cor); }
      else com(f, x, y, .95, p * 2); }
    return p;
  }

  /* ---------- cenas ---------- */
  var BX = 118; // onde fica o palitinho
  function base(t, o) { fundo(); boneco((o && o.x) || BX, t, o); bancada(); }
  function maos(e1, e2, d1, d2, x) { braco(x || BX, -1, e1, e2); braco(x || BX, 1, d1, d2); }
  function panelaDes(x, y, b, t, o) { // y = boca da panela
    o = o || {}; var h = 40, w = 42, cor = o.cor || "#a9d8ee";
    if (b.modo === "vapor") { // panela com cesto
      ret(x - w, y + 14, w * 2, h - 10, 8, "#b9b4c9", "#7d7793", 2.2); lin(x - w - 12, y + 24, x - w, y + 24, "#57506b", 6); lin(x + w, y + 24, x + w + 12, y + 24, "#57506b", 6);
      ret(x - w + 3, y - 10, w * 2 - 6, 26, 5, "#e4e1ee", "#7d7793", 2); for (var i = 0; i < 6; i++) circ(x - 30 + i * 12, y + 8, 2, "#8f8aa3");
      b.f.slice(0, 3).forEach(function (f, k, L) { com(f, x + (k - (L.length - 1) / 2) * 24, y - 13, .85, 0); }); ret(x - w + 3, y - 4, w * 2 - 6, 8, 2, "#e4e1ee"); vapor(x, y - 28, t, 4); return;
    }
    if (b.modo === "pressao") {
      ret(x - w, y, w * 2, h + 4, 10, "#b9b4c9", "#7d7793", 2.2); des("M" + (x - w - 3) + " " + y + " Q" + x + " " + (y - 26) + " " + (x + w + 3) + " " + y + "Z", "#d3cfdf", "#7d7793", 2.2); ret(x + w - 6, y - 4, 34, 7, 3, "#57506b"); ret(x - 3, y - 24, 6, 9, 2, "#57506b");
      em(x, y - 27, vai(t, 18) * .16, 1, function () { ret(-5, -7, 10, 8, 2, "#d9536f"); }); vapor(x, y - 40, t, 1); return;
    }
    if (o.tras !== 0) elip(x, y, w, 9, "#8f8aa3", "#7d7793", 2.2);
    elip(x, y + 2, w - 5, 6.4, cor);
    for (var j = 0; j < 7; j++) { var f = b.f[j % b.f.length]; if (LIQ[f.tipo]) continue; cubo(x - 28 + j * 9.4, y + 1 + Math.sin(t * 5 + j * 1.7) * 1.8, 7, f.den, t * (o.gira || 0) + j); }
    for (var q = 0; q < 4; q++) { var pb = (t * 1.4 + acaso(q)) % 1; circ(x - 26 + q * 17, y + 2, 1 + pb * 2.6, null, "rgba(255,255,255," + (1 - pb).toFixed(2) + ")", 1.4); }
  }
  function panelaFrente(x, y, b) { if (b.modo) return; c.beginPath(); c.moveTo(x - 42, y); c.quadraticCurveTo(x, y + 18, x + 42, y); c.lineTo(x + 42, y + 34); c.quadraticCurveTo(x + 42, y + 41, x + 34, y + 41); c.lineTo(x - 34, y + 41); c.quadraticCurveTo(x - 42, y + 41, x - 42, y + 34); c.closePath(); pinta("#9b6fe0", "#6d45b0", 2.4); lin(x - 54, y + 14, x - 42, y + 14, "#57506b", 6); lin(x + 42, y + 14, x + 54, y + 14, "#57506b", 6); lin(x - 32, y + 16, x - 32, y + 30, "rgba(255,255,255,.4)", 4); }
  function noPrato(b, x, y, t) { // comida pronta no prato
    elip(x, y + 5, 46, 11, "#ffffff", "#b18be8", 2.4); elip(x, y + 4, 34, 7, "#f3ecfb");
    if (b.massa) { c.beginPath(); c.ellipse(x, y + 3, 24, 13, 0, PI, 0); pinta(b.mist, esc2(b.mist, -.2), 1.6); }
    else b.f.slice(0, 3).forEach(function (f, i, L) { var px = x + (i - (L.length - 1) / 2) * 22; for (var k = 0; k < 5; k++) cubo(px - 8 + acaso(k + i) * 16, y + 2 - acaso(k + 7) * 7, 6.6, f.den, k); });
  }
  var CENAS = {
    inicio: function (t, u, b) {
      base(t, { olha: 1 });
      b.f.forEach(function (f, i, L) { var p = lim((t - .25 - i * .22) * 3), k = L.length, x = k < 2 ? 230 : 165 + i * (170 / (k - 1)); if (p > 0) com(f, x, BANC - 16 - (i % 2) * 2 - Math.sin(p * PI) * 14, 1.15 * sua(p), 0); });
      maos(BX - 34, 92 + vai(t, 7) * 6, BX + 40, 176);
    },
    lavar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); ret(X - 52, BANC - 14, 104, 24, 8, "#dfe3ee", "#8f8aa3", 2.2);
      des("M" + (X + 34) + " " + (BANC - 14) + " V" + (BANC - 74) + " Q" + (X + 34) + " " + (BANC - 92) + " " + (X + 16) + " " + (BANC - 92) + " Q" + X + " " + (BANC - 92) + " " + X + " " + (BANC - 78), null, "#8f8aa3", 7);
      c.globalAlpha = .75; lin(X, BANC - 74, X, BANC - 14, "#8fcdec", 7); c.globalAlpha = 1;
      var x = X + vai(t, 6) * 5, y = BANC - 34; com(b.f[(t / 1.6 | 0) % b.f.length], x, y, 1.35, vai(t, 5) * .3);
      for (var i = 0; i < 8; i++) { var p = (t * 1.5 + acaso(i)) % 1, d = (acaso(i + 3) - .5) * 60 * p; circ(X + d, BANC - 46 - Math.sin(p * PI) * 14 + p * 26, 2, "#8fcdec"); }
      maos(x - 20, y + 4, x + 12, y - 6);
    },
    cortar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 116);
      var f = b.f[Math.min(b.f.length - 1, u * b.f.length | 0)], s = (u * b.f.length) % 1, ch = Math.abs(vai(t, 8)), y = BANC - 24, fx = X + 34 - s * 66;
      c.save(); c.beginPath(); c.rect(0, 0, fx + 2, H); c.clip(); em(X, y, 0, 1, function () { com(f, 0, 0, 2, 0); }); c.restore();
      var n = Math.round(s * 14); for (var i = 0; i < n; i++) cubo(X + 34 - i * 4.4 + acaso(i) * 5, BANC - 11 - (i % 3) * 6, 8, f.den, acaso(i) * 2);
      em(fx, y - 12 - ch * 22, 0, 1, function () { ret(-4, -14, 8, 40, 2, "#dfe3ee", "#8f8aa3", 1.6); ret(-4, -34, 8, 22, 4, "#5b3d8f"); });
      maos(Math.max(X - 46, fx - 34), BANC - 26, fx, y - 38 - ch * 22);
    },
    cortar4: function (t, u, b) { // uva: sempre em 4 no comprimento
      base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 124); var f = b.f.filter(function (x) { return x.tipo === "uva"; })[0] || { cor: "#7b3fa0", den: "#c9a2dd" }, y = BANC - 34, ab = sua((u - .5) * 3);
      if (ab < .05) { elip(X, y, 17, 25, f.cor, esc2(f.cor, -.3)); elip(X - 6, y - 8, 3, 7, "rgba(255,255,255,.45)"); if (u > .2) lin(X, y - 25, X, y - 25 + 50 * lim((u - .2) * 5), "#ffffff", 2.4); if (u > .38) lin(X - 17, y, X - 17 + 34 * lim((u - .38) * 9), y, "#ffffff", 0.01); }
      else [-1.5, -.5, .5, 1.5].forEach(function (k) { em(X + k * (10 + 17 * ab), y, k * .1, 1, function () { des("M-6 0 Q-6 -24 0 -24 Q6 -24 6 0 Q6 24 0 24 Q-6 24 -6 0Z", f.cor); des("M-1 -20 Q-4 0 -1 20 L4 17 Q5 0 4 -17Z", f.den); }); });
      var fy = y - 40 + 26 * Math.abs(vai(t, 3)); if (ab < 1) em(X, fy, 0, 1, function () { ret(-3, -14, 6, 36, 2, "#dfe3ee", "#8f8aa3", 1.6); ret(-4, -34, 8, 22, 4, "#5b3d8f"); });
      txt("em 4, no comprimento", X + 14, 88, 15); maos(X - 42, BANC - 22, ab < 1 ? X : X + 58, ab < 1 ? fy - 38 : BANC - 22);
    },
    descascar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); tigelaT(X + 6, BANC - 18, 30); var f = b.f[Math.min(b.f.length - 1, u * b.f.length | 0)], s = (u * b.f.length) % 1, x = X - 8, y = BANC - 62;
      em(x, y, .5, 1, function () { com(f, 0, 0, 1.9, 0); }); c.save(); c.beginPath(); c.rect(x - 50, y - 50, 100 * s, 100); c.clip(); em(x, y, .5, 1, function () { com({ tipo: f.tipo, cor: f.den, den: f.den, nome: f.nome }, 0, 0, 1.85, 0); }); c.restore();
      for (var i = 0; i < 4; i++) { var p = (t * .8 + i / 4) % 1; em(X + 4 + i * 5, y + 14 + p * 30, p * 5, 1, function () { des("M-8 0 Q0 -7 8 0", null, f.cor, 3.6); }); }
      tigelaF(X + 6, BANC - 18, 30, 17); var px = x - 14 + s * 26 + vai(t, 9) * 7, py = y - 20 + vai(t, 9) * 7;
      em(px, py, .7, 1, function () { ret(-3, -24, 6, 22, 3, "#5b3d8f"); ret(-7, -3, 14, 5, 2, "#dfe3ee", "#8f8aa3", 1.4); }); maos(x - 26, y + 12, px + 14, py - 14);
    },
    ralar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); var y = BANC, m = vai(t, 7) * 12; des("M" + (X - 22) + " " + y + " L" + (X - 13) + " " + (y - 62) + " H" + (X + 13) + " L" + (X + 22) + " " + y + "Z", "#dfe3ee", "#8f8aa3", 2.2); lin(X - 9, y - 68, X + 9, y - 68, "#5b3d8f", 6);
      for (var i = 0; i < 12; i++) circ(X - 9 + (i % 3) * 9, y - 50 + Math.floor(i / 3) * 11, 1.8, "#8f8aa3");
      for (var k = 0; k < 6 + u * 20; k++) lin(X + 18 + acaso(k) * 34, y - 3 - acaso(k + 8) * 9 * u, X + 25 + acaso(k) * 34, y - 1 - acaso(k + 9) * 9 * u, b.f[0].den, 2.6);
      com(b.f[0], X + 24, y - 38 + m, 1.1, 1.2); maos(X - 8, y - 70, X + 32, y - 42 + m);
    },
    tirar: function (t, u, b) { // sementes, caroço, miolo, polpa: com a colher
      base(t, { olha: 1, baixo: 1 }); var f = b.f[0], y = BANC - 20, s = /semente|caroco|miolo/.test(b.t || ""), pt = (t * .7) % 1, cx = X - 14;
      tigelaT(X + 62, BANC - 14, 22); c.beginPath(); c.arc(cx, y - 8, 30, 0, PI); c.closePath(); pinta(f.den, f.cor, 5);
      var n = Math.max(0, 5 - (u * 6 | 0)); if (s) { elip(cx, y - 8, 16, 5, esc2(f.den, -.18)); for (var i = 0; i < n; i++) elip(cx - 10 + i * 5, y - 7, 1.8, 3, "#5a3a20"); } else elip(cx, y - 8, 27 - u * 4, 6, esc2(f.den, -.15));
      var ex = cx + (X + 62 - cx) * sua(pt), ey = y - 12 - Math.sin(pt * PI) * 30; if (s) { elip(ex, ey, 2.4, 3.6, "#5a3a20"); } else circ(ex, ey, 6, f.den);
      tigelaF(X + 62, BANC - 14, 22, 13); colher(ex, ey, .7, null, .9); maos(cx - 34, y - 2, ex + 24, ey - 28);
    },
    desfiar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); elip(X, BANC - 5, 56, 10, "#ffffff", "#b18be8", 2.4); var a = Math.abs(vai(t, 3.4)) * 16, f = b.f.filter(function (x) { return /frango|carne|peixe/.test(x.tipo); })[0] || b.f[0];
      for (var i = 0; i < 8 + u * 22; i++) { var x = X - 40 + acaso(i) * 80, y = BANC - 9 - acaso(i + 5) * 9; em(x, y, acaso(i + 2) * 2 - 1, 1, function () { des("M-9 0 Q0 -4 9 1", null, i % 2 ? f.den : esc2(f.den, -.15), 3.2); }); }
      if (u < .85) em(X, BANC - 18, 0, 1.5 * (1 - u * .7), function () { ret(-17, -9, 34, 16, 7, f.den, esc2(f.den, -.25)); lin(-10, -4, 10, -5, esc2(f.den, -.15), 1.6); lin(-10, 1, 10, 0, esc2(f.den, -.15), 1.6); });
      garfo(X - 10 - a, BANC - 28, .45); garfo(X + 10 + a, BANC - 28, -.45); maos(X + 8 - a, BANC - 65, X + 28 + a, BANC - 63);
    },
    conferir: function (t, u, b) { // procurar espinhas e ossinhos
      base(t, { olha: 1, baixo: 1 }); elip(X, BANC - 5, 58, 10, "#ffffff", "#b18be8", 2.4); var f = b.f.filter(function (x) { return /frango|carne|peixe/.test(x.tipo); })[0] || b.f[0];
      for (var i = 0; i < 7; i++) elip(X - 38 + i * 12.6, BANC - 11 - (i % 2) * 5, 9, 5.4, f.den, esc2(f.den, -.25), 1.4);
      var lx = X + vai(t, 1.8) * 26, ly = BANC - 34; if (u < .6) lin(lx - 6, ly + 14, lx + 7, ly + 9, "#8f8aa3", 1.8);
      circ(lx, ly + 6, 19, "rgba(207,233,248,.55)", "#5b3d8f", 4.4); lin(lx + 13, ly - 8, lx + 24, ly - 22, "#5b3d8f", 6);
      if (u > .6) { em(X + 72, BANC - 60, .4, 1, function () { lin(-12, 0, 12, 0, "#8f8aa3", 2.6); [-6, 0, 6].forEach(function (d) { lin(d, 0, d + 4, -6, "#8f8aa3", 2); lin(d, 0, d + 4, 6, "#8f8aa3", 2); }); }); txt("fora!", X + 74, BANC - 84, 14, "#c0325a"); }
      maos(X - 34, BANC - 16, lx + 25, ly - 23);
    },
    panela: function (t, u, b) {
      base(t, { olha: 1 }); fogo(X, t); var y = BANC - 56, vapo = b.modo === "vapor", cor = b.massa ? b.mist : /leite/.test(b.t) ? "#fdf8ec" : /molho|tomate/.test(b.t) ? "#e2694f" : "#cfe6ee";
      if (b.modo === "vapor") y = BANC - 58;
      panelaDes(X, y, b, t, { cor: cor, gira: b.mexe ? 1.5 : 0 });
      if (b.cai && !b.modo) { var p = cai(b, t, X + 4, y - 58, y); panelaFrente(X, y, b); maos(X - 56, y + 12, X - 4, y - 66 - Math.sin(p * PI) * 4); }
      else if (b.modo) maos(X - 54, y + 26, BX + 44, 178);
      else if (b.tampa && u > .12) { panelaFrente(X, y, b); var ty = y - 60 * (1 - sua(u * 5 - .4)) + Math.abs(vai(t, 14)) * 1.4; des2tampa(X, ty); vapor(X + 34, y - 10, t, 1); maos(X - 56, y + 12, u < .45 ? X : BX + 46, u < .45 ? ty - 24 : 176); }
      else { var a = b.mexe ? t * 4 : t * 1.8, mx = X + Math.cos(a) * 18, my = y + 2 + Math.sin(a) * 3; colher(mx, my, .35, null, 1.25); panelaFrente(X, y, b); vapor(X, y - 12, t, 3); maos(X - 56, y + 12, mx + 18, my - 50); }
    },
    frigideira: function (t, u, b) {
      base(t, { olha: 1 }); fogo(X + 10, t); var x = X + 10, y = BANC - 22, disco = b.vira || b.massa || /ovo/.test(b.f[0].tipo), pulo = 0, giro = 0;
      if (disco && !b.mexe) { var q = (t % 2.6) / 2.6; if (q > .5) { var z = (q - .5) * 2; pulo = Math.sin(z * PI) * 46; giro = z * PI; } }
      elip(x, y, 48, 9, "#57506b", "#3d3750", 2.4); elip(x, y + 1, 41, 6, "#6f6884");
      if (disco && !b.mexe) em(x, y - 1 - pulo, 0, 1, function () { c.scale(1, Math.max(.24, Math.abs(Math.cos(giro)) * .24 + Math.sin(giro) * .4)); var k = b.massa ? b.mist : b.f[0].den; circ(0, 3, 27, esc2(k, -.35)); circ(0, 0, 27, esc2(k, -.12)); circ(0, 0, 21, esc2(k, .1)); });
      else for (var i = 0; i < 13; i++) { var f = b.f[i % b.f.length]; if (LIQ[f.tipo]) continue; var h = b.mexe ? Math.max(0, Math.sin(t * 5 + i * 1.3)) * 7 : Math.max(0, Math.sin(t * 14 + i * 2)) * 1.6; cubo(x - 32 + acaso(i) * 64, y - 2 - h - (i % 3) * 2, 7.6, f.tipo === "carne" ? f.den : f.den, acaso(i) * 3 + (b.mexe ? h * .2 : 0)); }
      c.beginPath(); c.moveTo(x - 48, y); c.quadraticCurveTo(x, y + 18, x + 48, y); c.lineTo(x + 38, y + 14); c.lineTo(x - 38, y + 14); c.closePath(); pinta("#57506b", "#3d3750", 2.4); ret(x + 46, y - 2, 42, 8, 4, "#3d3750"); vapor(x, y - 14, t, 3);
      if (b.cai) { cai(b, t, x, y - 78, y - 4); maos(BX + 40, 178, x - 8, y - 86); }
      else if (b.tampa && u > .5) { des2tampa(x, y - 4 + Math.abs(vai(t, 13))); maos(BX + 40, 178, x, y - 28); }
      else { var ex = x + (b.mexe ? vai(t, 5) * 22 : -30 + (pulo > 0 ? 8 : 0)), ey = y - 3 - pulo * .1; em(ex, ey, -.55, 1, function () { lin(0, -48, 0, -8, "#c18f54", 4.6); ret(-7, -10, 14, 14, 3, "#d9a86c", "#b98748", 1.4); }); maos(BX + 34, 180, ex - 24, ey - 40); }
    },
    forno: function (t, u, b) {
      base(t, { olha: 1 }); var x = X + 22, y = BANC - 98; ret(x - 62, y, 124, 98, 8, "#efe9f7", "#8f8aa3", 2.4); ret(x - 62, y, 124, 20, 8, "#d9c4f7", "#8f8aa3", 2); [-44, -26, 40].forEach(function (d, i) { circ(x + d, y + 10, 5, "#ffffff", "#5b3d8f", 2); lin(x + d, y + 10, x + d + Math.sin(i) * 4, y + 6, "#5b3d8f", 1.8); });
      var br = .75 + vai(t, 3) * .12; ret(x - 50, y + 32, 100, 54, 6, "#ffb861", "#8f8aa3", 2.4); c.globalAlpha = br * .4; ret(x - 50, y + 32, 100, 54, 6, "#ff8a3d"); c.globalAlpha = 1;
      for (var i = 0; i < 6; i++) lin(x - 46, y + 74, x + 46, y + 74, "#8f5a35", 1); var e = sua(u * 4), g = u;
      ret(x - 38, y + 66, 76, 9, 3, "#57506b"); if (b.massa) { var cr = 13 + g * 9; c.beginPath(); c.ellipse(x, y + 67, 34, cr, 0, PI, 0); pinta(esc2(b.mist, -g * .3), esc2(b.mist, -.4), 1.6); } else b.f.slice(0, 4).forEach(function (f, k, L) { com({ tipo: f.tipo, cor: esc2(f.cor, -g * .18), den: f.den, nome: f.nome }, x + (k - (L.length - 1) / 2) * 21, y + 57, .85, 0); });
      for (var k = 0; k < 3; k++) { var p = (t * .8 + k / 3) % 1; c.globalAlpha = Math.sin(p * PI) * .7; em(x - 30 + k * 30, y + 80 - p * 40, 0, 1, function () { des("M0 6 Q-4 2 0 -1 Q4 -4 0 -8", null, "#fff3d6", 2.6); }); c.globalAlpha = 1; }
      lin(x - 36, y + 26, x + 36, y + 26, "#8f8aa3", 4); maos(BX - 30, 176, e < .9 ? x - 36 : BX + 38, e < .9 ? y + 26 : 176);
    },
    micro: function (t, u, b) { base(t, { olha: 1 }); var x = X + 18, y = BANC - 72; ret(x - 62, y, 124, 72, 8, "#efe9f7", "#8f8aa3", 2.4); ret(x - 54, y + 9, 80, 52, 5, "#ffe9b8", "#8f8aa3", 2); em(x - 14, y + 46, 0, 1, function () { ret(-14 * Math.abs(Math.cos(t)) - 5, -16, 28 * Math.abs(Math.cos(t)) + 10, 20, 4, ROXO); elip(0, 8, 28, 4, null, "#c9ac7a", 2); }); elip(x - 14, y + 30, 12, 4, b.mist); ret(x + 33, y + 12, 22, 12, 3, "#4b2b7f"); for (var i = 0; i < 6; i++) circ(x + 37 + (i % 3) * 7, y + 34 + (i / 3 | 0) * 9, 2.4, "#8f8aa3"); maos(BX - 28, 178, u < .3 ? x + 38 : BX + 40, u < .3 ? y + 34 : 178); },
    waffle: function (t, u, b) { base(t, { olha: 1 }); var x = X + 8, y = BANC, a = -1.1 * (1 - sua(u * 3)); ret(x - 40, y - 16, 80, 16, 5, "#57506b"); elip(x, y - 17, 34, 5, b.mist); em(x + 40, y - 18, -a, 1, function () { ret(-80, -14, 80, 14, 6, "#6f6884", "#3d3750", 2); }); if (u > .35) vapor(x, y - 38, t, 3); maos(BX + 30, 180, x - 36 + (a * -20), y - 28 + a * 48); },
    amassar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); var y = BANC - 34, k = Math.abs(vai(t, 4.5)), cor = b.mist, m = sua(u * 1.5); tigelaT(X, y, 46);
      c.beginPath(); c.ellipse(X, y + 3, 38, 9 + 6 * m, 0, PI, 0); c.quadraticCurveTo(X, y + 12, X - 38, y + 3); pinta(esc2(cor, m > .6 ? 0 : .1)); var n = Math.round(12 * (1 - m * .75)); for (var i = 0; i < n; i++) cubo(X - 28 + acaso(i) * 56, y - 3 - acaso(i + 4) * 7, 9 - m * 4, b.f[i % b.f.length].den, i);
      garfo(X + 4, y - 14 - k * 20, .18, 1.15); tigelaF(X, y, 46, 34); maos(X - 44, y + 6, X + 12, y - 60 - k * 20);
    },
    misturar: function (t, u, b) {
      base(t, { olha: 1, baixo: 1 }); var y = BANC - 34, a = t * 5, mx = X + Math.cos(a) * 20, my = y + 1 + Math.sin(a) * 4, m = sua(u * 1.6 - .3); tigelaT(X, y, 48, b.mist);
      for (var i = 0; i < 9; i++) { var g = a * .7 + i * .7, r = 10 + (i % 3) * 9; c.globalAlpha = 1 - m * .7; cubo(X + Math.cos(g) * r, y + 1 + Math.sin(g) * r * .17, 7, b.f[i % b.f.length].den, g); } c.globalAlpha = 1;
      des2esp(X, y + 1, a, esc2(b.mist, -.14)); colher(mx, my, .3, null, 1.25); tigelaF(X, y, 48, 34); if (u < .45 && b.novo) cai(b, t, X - 4, y - 74, y); maos(X - 46, y + 6, mx + 16, my - 52);
    },
    juntar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var y = BANC - 34; tigelaT(X, y, 48, b.mist); var p = cai(b, t, X + 2, y - 60, y); tigelaF(X, y, 48, 34); maos(X - 46, y + 6, X - 6, y - 68 - Math.sin(p * PI) * 4); },
    jarra: function (t, u, b) { base(t, { olha: 1 }); var y = BANC - 74, cor = b.mist; c.beginPath(); c.moveTo(X - 26, y); c.lineTo(X + 26, y); c.lineTo(X + 21, BANC); c.lineTo(X - 21, BANC); c.closePath(); pinta("rgba(255,255,255,.75)", "#8fb8d4", 2.4); c.beginPath(); c.moveTo(X - 24.6, y + 18); c.lineTo(X + 24.6, y + 18); c.lineTo(X + 20, BANC - 2); c.lineTo(X - 20, BANC - 2); c.closePath(); c.globalAlpha = .75; pinta(cor); c.globalAlpha = 1; des("M" + (X + 26) + " " + (y + 10) + " q22 4 16 28 q-3 12 -19 12", null, "#8fb8d4", 5); for (var i = 0; i < 5; i++) { var f = b.f[i % b.f.length]; if (!LIQ[f.tipo]) com(f, X - 10 + (i % 2) * 18, y + 30 + i * 8 + vai(t + i, 3) * 2, .55, i); } if (u < .5) { cai(b, t, X, y - 34, y + 10); maos(BX + 34, 178, X - 8, y - 42); } else { var a = t * 5; colher(X + Math.cos(a) * 9, y + 34, .1, null, 1.2); maos(X - 30, y + 40, X + Math.cos(a) * 9 + 5, y - 20); } },
    batedor: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var y = BANC - 34, a = t * 11, mx = X + Math.cos(a) * 15, my = y + Math.sin(a) * 3; tigelaT(X, y, 48, /ovo/.test(b.f.map(function (f) { return f.tipo; }).join()) ? "#f9dc6a" : b.mist); des2esp(X, y + 1, a, "#fdf0b8"); em(mx, my, .3, 1.1, function () { lin(0, -52, 0, -22, "#5b3d8f", 5); [-7, -3, 3, 7].forEach(function (d) { des("M0 -22 Q" + d * 1.6 + " -8 0 4", null, "#8f8aa3", 1.8); }); }); tigelaF(X, y, 48, 34); maos(X - 46, y + 6, mx + 14, my - 46); },
    liquid: function (t, u, b) {
      var liga = u > .42; base(t, { olha: 1, boca: liga ? "o" : "" }); var x = X + (liga ? vai(t, 40) * .8 : 0), y = BANC - 92; ret(x - 24, BANC - 24, 48, 24, 6, ROXO, "#6d45b0", 2.4); circ(x, BANC - 12, 6, "#ffffff", "#6d45b0", 2); lin(x, BANC - 12, x + (liga ? 4 : 0), BANC - 16, "#6d45b0", 2);
      c.beginPath(); c.moveTo(x - 28, y); c.lineTo(x + 28, y); c.lineTo(x + 19, BANC - 24); c.lineTo(x - 19, BANC - 24); c.closePath(); pinta("rgba(255,255,255,.8)", "#8fb8d4", 2.4);
      if (liga) { c.beginPath(); c.moveTo(x - 24, y + 18 + vai(t, 20) * 2); c.quadraticCurveTo(x, y + 28, x + 24, y + 18 - vai(t, 20) * 2); c.lineTo(x + 18.6, BANC - 25); c.lineTo(x - 18.6, BANC - 25); c.closePath(); pinta(b.mist); des2esp(x, y + 38, t * 14, esc2(b.mist, .35)); ret(x - 30, y - 10, 60, 11, 4, "#5b3d8f"); maos(BX + 34, 178, x, y - 14); }
      else { b.f.slice(0, 5).forEach(function (f, i) { var p = sua((t - i * .28) * 2.4); if (p > 0) com(f, x - 8 + (i % 2) * 17, y - 44 + p * (88 - i * 11), .72, i); }); maos(BX + 34, 178, x - 18, y - 32); }
    },
    martelo: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 116); var k = Math.abs(vai(t, 6)); em(X, BANC - 14, 0, 1, function () { c.scale(2 + u * .5, 1.3 - u * .4); com(b.f[0], 0, 0, 1, 0); }); em(X + 6, BANC - 32 - k * 26, 0, 1, function () { ret(-13, -8, 26, 16, 3, "#8f8aa3", "#57506b", 2); lin(-13, 0, -46, -10, "#c18f54", 5.4); }); maos(X - 58, BANC - 12, X - 38, BANC - 41 - k * 26); },
    coar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var y = BANC - 66; tigelaT(X, BANC - 24, 34, b.mist); lin(X - 8, y + 20, X - 6, BANC - 24, b.mist, 3); lin(X + 8, y + 20, X + 7, BANC - 24, b.mist, 3); lin(X, y + 23, X, BANC - 24, b.mist, 3); tigelaF(X, BANC - 24, 34, 24); c.beginPath(); c.arc(X, y, 28, 0, PI); c.closePath(); pinta("rgba(223,227,238,.9)", "#8f8aa3", 2.4); for (var i = -2; i <= 2; i++) lin(X + i * 9, y + 1, X + i * 7, y + 24 - Math.abs(i) * 5, "#8f8aa3", 1); lin(X + 28, y, X + 62, y - 4, "#5b3d8f", 6); pedacos(b, X, y, 36, 9, 6); var a = vai(t, 4) * 10; colher(X + a, y + 2, .2, null, 1); maos(X - 30, y + 2, X + a + 9, y - 40); },
    espremer: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var f = b.f.filter(function (x) { return x.tipo === "fruta"; })[0] || b.f[0], y = BANC - 58, k = 1 - Math.abs(vai(t, 3.4)) * .2; tigelaT(X, BANC - 22, 34, f.den); em(X, y, 0, 1, function () { c.scale(1 + (1 - k), k); c.beginPath(); c.arc(0, 0, 21, PI, 0); c.closePath(); pinta(f.cor, esc2(f.cor, -.25)); elip(0, 0, 21, 4, f.den); }); for (var i = 0; i < 5; i++) { var p = (t * 1.5 + acaso(i)) % 1; elip(X - 10 + i * 5, y + 5 + p * 28, 2, 3.2, esc2(f.den, -.05)); } tigelaF(X, BANC - 22, 34, 22); maos(X - 20, y - 14, X + 18, y - 16); },
    temperar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var f = b.f[(t / 1.4 | 0) % b.f.length]; noPrato(b, X, BANC - 14, t); var x = X + vai(t, 5) * 16, y = BANC - 74, cor = f.tipo === "carne" || f.tipo === "peixe" || f.tipo === "frango" ? "#7aa84a" : f.cor; for (var i = 0; i < 14; i++) { var p = (t * 1.3 + acaso(i)) % 1, px = X - 22 + acaso(i + 3) * 44; if (/queijo|farinha|graos/.test(f.tipo)) lin(px, y + 14 + p * 46, px + 4, y + 16 + p * 46, f.cor === "#faf4e6" ? "#e8d2a4" : f.cor, 2.4); else circ(px, y + 14 + p * 46, 1.9, cor); } maos(BX + 34, 178, x, y); },
    regar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var f = b.f.filter(function (x) { return LIQ[x.tipo]; })[0] || (/azeite/.test(b.t) ? { tipo: "azeite", cor: "#d9c13a", den: "#d9c13a" } : /agua/.test(b.t) ? { tipo: "agua", cor: "#a9d8ee", den: "#c9e8f6" } : { tipo: "pote", cor: b.f[0].den, den: b.f[0].den }), x = X + vai(t, 2) * 14; noPrato(b, X, BANC - 14, t); lin(x, BANC - 72, x, BANC - 18, f.tipo === "agua" ? "#8fcdec" : f.cor, f.tipo === "azeite" ? 2.6 : 5); com(f, x - 20, BANC - 80, 1.6, 1.9); maos(BX + 34, 180, x - 26, BANC - 82); },
    pincelar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); ret(X - 54, BANC - 8, 108, 8, 3, "#57506b"); [-34, 0, 34].forEach(function (d, i) { c.beginPath(); c.ellipse(X + d, BANC - 8, 15, 13, 0, PI, 0); pinta(u * 3 > i ? "#e9a13c" : "#f0d29a", "#c18f54", 1.6); }); var x = X - 34 + u * 68 + vai(t, 8) * 7; em(x, BANC - 26, .4, 1, function () { lin(0, -44, 0, -8, "#c18f54", 5); ret(-5, -10, 10, 14, 3, "#f8d45c", "#c18f54", 1.4); }); maos(BX + 34, 180, x + 16, BANC - 62); },
    rechear: function (t, u, b) { // espalhar no pão, disco ou tortilha
      base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 124); var y = BANC - 12, f = b.f.filter(function (x) { return x.tipo !== "pao"; }), k = f.length ? f : [{ tipo: "pote", cor: b.mist, den: b.mist }], n = k.length, i, x = X - 34 + ((t * .5) % 1) * 66;
      ret(X - 44, y - 2, 88, 9, 4, "#f0d29a", "#c98f4a", 2.2); for (i = 0; i < n; i++) { var q = lim(u * n * 1.25 - i); if (q > 0) ret(X - 40, y - 8 - i * 6, 80 * q, 6, 3, k[i].tipo === "folha" ? "#5aa84c" : k[i].den, esc2(k[i].den, -.2), 1.2); }
      var fx = X - 40 + 80 * lim((u * n * 1.25) % 1), top = y - 12 - Math.min(n - 1, u * n * 1.25 | 0) * 6; em(fx, top, -.35, 1, function () { ret(-22, -4, 26, 7, 3, "#dfe3ee", "#8f8aa3", 1.4); ret(4, -5, 22, 8, 4, "#5b3d8f"); }); maos(X - 52, BANC - 14, fx + 20, top - 7);
    },
    enrolar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 130); var p = sua(u * 1.3), x = X - 46 + p * 70, r = 7 + p * 9; ret(x, BANC - 12, X + 48 - x, 6, 3, "#f0d29a", "#c98f4a", 1.8); ret(x, BANC - 15, Math.max(0, X + 40 - x), 4, 2, b.f[0].den); circ(x, BANC - 7 - r, r, "#f0d29a", "#c98f4a", 2.2); c.beginPath(); for (var i = 0; i < 30; i++) { var a = i * .42 + p * 7, q = r * .85 * i / 30; c[i ? "lineTo" : "moveTo"](x + Math.cos(a) * q, BANC - 7 - r + Math.sin(a) * q); } pinta(null, b.f[0].den === "#fbf6ea" ? "#c98f4a" : b.f[0].den, 2.6); maos(x - 14, BANC - 14 - r, x - 4, BANC - 14 - r * 2); },
    dobrar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 124); var p = sua(u * 1.6 - .2), a = PI * p, col = b.massa ? b.mist : "#f0d29a", ex = X + 44 * Math.cos(a), ey = BANC - 12 - 44 * Math.sin(a) - 4 * p; lin(X, BANC - 11, X - 44, BANC - 11, esc2(col, -.15), 8); elip(X - 20, BANC - 17, 18, 4.5, b.f[0].den); lin(X, BANC - 12 - 4 * p, ex, ey, col, 8); if (p > .98 && /garfo/.test(b.t)) garfo(X - 40, BANC - 24, 0, .8); maos(X - 52, BANC - 14, ex, ey - 6); },
    rolo: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 136); var w = 26 + sua(u) * 32, h = 24 - sua(u) * 15, m = vai(t, 4) * w * .6; c.beginPath(); c.ellipse(X, BANC - 7, w, h, 0, PI, 0); pinta(b.mist === "#a9d8ee" ? "#f3e3b8" : esc2(b.mist, .2), "#c9ac7a", 2); var y = BANC - 17 - h; circ(X + m, y + 1, 10, "#d9a86c", "#b98748", 2.4); circ(X + m, y + 1, 4, "#b98748"); maos(X + m - 9, y - 7, X + m + 9, y - 8); },
    sovar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); tabua(X, BANC, 136); var k = vai(t, 4), m = "#f3e0b4"; em(X, BANC - 6, 0, 1, function () { c.beginPath(); c.moveTo(-40 - k * 6, 0); c.quadraticCurveTo(-34, -34 + k * 8, 0, -24 + k * 5); c.quadraticCurveTo(34, -34 - k * 8, 40 + k * 6, 0); c.closePath(); pinta(m, "#c9ac7a", 2.2); }); for (var i = 0; i < 9; i++) circ(X - 56 + i * 14, BANC - 3 - acaso(i) * 2, 1.4, "#ffffff"); maos(X - 12, BANC - 32 + k * 7, X + 14, BANC - 32 - k * 7); },
    modelar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); ret(X - 60, BANC - 7, 122, 7, 3, "#57506b"); var n = u * 6 | 0, k = b.massa ? b.mist : media(b.f), a = t * 9, comp = /alongad|palito|dedo/.test(b.t), ach = /disco|achat|hamburg|nugget|biscoit/.test(b.t); for (var i = 0; i < n; i++) elip(X - 48 + i * 19.5, BANC - 7 - (ach ? 5 : 8), comp ? 9 : 8.6, ach || comp ? 5 : 8.4, k, esc2(k, -.25), 1.6); var y = BANC - 58; elip(X - 6, y, 11 + Math.abs(vai(t, 4)), comp ? 7 : 10.5, k, esc2(k, -.25), 1.8); lin(X - 10 + Math.cos(a) * 3, y - 3, X - 4 + Math.cos(a) * 3, y - 4, esc2(k, .4), 2.4); maos(X - 8 + Math.cos(a) * 7, y + 14, X - 5 - Math.cos(a) * 7, y - 14); },
    empanar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var q = (t % 2.8) / 2.8, liq = b.f.filter(function (x) { return x.tipo === "ovo"; })[0] ? "#f9dc6a" : "#fdf8ec"; tigelaT(X - 26, BANC - 18, 27, liq); tigelaT(X + 38, BANC - 18, 27, /chocolate/.test(b.t) ? "#6b3f26" : /canela/.test(b.t) ? "#b8672c" : "#e8c98a"); var x = X - 26 + 64 * sua(q * 3 - 1), y = BANC - 26 - Math.abs(Math.cos(q * PI * 2)) * 32; elip(x, y, 14, 9, q > .5 ? "#dfae62" : b.f[0].den, "#a8783a", 1.8); tigelaF(X - 26, BANC - 18, 27, 18); tigelaF(X + 38, BANC - 18, 27, 18); maos(BX + 32, 180, x, y - 13); },
    ovo: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var y = BANC - 24, p = sua((u - .25) * 2.4), ov = { tipo: "ovo", cor: "#f6dcc0", den: "#f7cf3d" }; elip(X, y + 6, 50, 11, "#57506b", "#3d3750", 2.4); elip(X, y + 5, 42, 7.6, "#f0d29a"); if (u < .25) com(ov, X, y - 38 + Math.abs(vai(t, 9)) * 6, 1.4, 0); else { [-1, 1].forEach(function (d) { em(X + d * 16, y - 50, d * .5, 1, function () { c.beginPath(); c.arc(0, 0, 13, d > 0 ? -PI / 2 : PI / 2, d > 0 ? PI / 2 : PI * 1.5); c.closePath(); pinta("#f6dcc0", "#c9a27a", 1.8); }); }); var q = y - 44 + 47 * p; elip(X, q, 6 + 16 * p, 11 - 6 * p, "#ffffff", "#e8dfd0", 1.4); circ(X, q - 1, 6, "#f7b52c"); } maos(X - 24, y - 50, X + 24, y - 52); },
    secar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var m = vai(t, 5) * 10; ret(X - 52, BANC - 6, 104, 7, 3, "#d9c4f7", "#b18be8", 1.6); [-26, 0, 26].forEach(function (d, i) { com(b.f[i % b.f.length], X + d, BANC - 20, 1, 0); }); em(X + m, BANC - 34, 0, 1, function () { des("M-30 8 Q-26 -12 0 -10 Q26 -12 30 8 Q16 2 0 8 Q-16 2 -30 8Z", "#ffffff", "#b18be8", 2.2); }); maos(X + m - 14, BANC - 42, X + m + 12, BANC - 43); },
    espetar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var n = 5, y = BANC - 44, k = u * n * 1.15; lin(X - 52, y, X + 56, y, "#d9a86c", 4); for (var i = 0; i < n; i++) if (k > i) com(b.f[i % b.f.length], X + 40 - i * 17 - (1 - sua((k - i) * 1.4)) * 60, y, .72, 0); maos(X - 54, y + 2, X + 40 - Math.min(n - 1, k | 0) * 17 - (1 - sua((k % 1) * 1.4)) * 60 - 6, y - 14); txt("palito sem ponta", X + 10, BANC - 16, 13); },
    forma: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var p = sua(u * 1.2), y = BANC - 28; c.beginPath(); c.moveTo(X - 40, y + 25 - 20 * p); c.quadraticCurveTo(X, y + 20 - 24 * p, X + 40, y + 25 - 20 * p); c.lineTo(X + 38, BANC - 2); c.lineTo(X - 38, BANC - 2); pinta(b.massa ? b.mist : b.f[0].den); if (!b.massa) b.f.slice(0, 4).forEach(function (f, i, L) { var q = sua(u * 5 - i); if (q > 0) com(f, X + (i - (L.length - 1) / 2) * 23, y - 40 + 44 * q, .95, 0); }); c.globalAlpha = .86; c.beginPath(); c.moveTo(X - 46, y); c.lineTo(X + 46, y); c.lineTo(X + 39, BANC); c.lineTo(X - 39, BANC); c.closePath(); pinta("rgba(143,138,163,.45)", "#57506b", 2.6); c.globalAlpha = 1; if (b.massa && u < .82) { lin(X + 2, y - 40, X + 2, y + 8, b.mist, 8); em(X - 16, y - 48, .8, 1, function () { tigelaT(0, 0, 22, b.mist); tigelaF(0, 0, 22, 18); }); } maos(b.massa ? X - 34 : X - 48, b.massa ? y - 40 : y + 6, b.massa ? X - 4 : X + (((u * 4) | 0) - 1.5) * 20, b.massa ? y - 62 : y - 40); },
    forminhas: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var k = u * 4.6, y = BANC - 26, i; for (i = 0; i < 4; i++) { var x = X - 45 + i * 31, q = lim(k - i); c.beginPath(); c.rect(x - 9, BANC - 22 * q, 18, 22 * q); pinta(b.mist); des("M" + (x - 13) + " " + y + " H" + (x + 13) + " L" + (x + 9) + " " + BANC + " H" + (x - 9) + "Z", "rgba(217,196,247,.55)", "#9b6fe0", 2.2); } var j = Math.min(3, k | 0), jx = X - 45 + j * 31; if (k < 4) lin(jx, y - 30, jx, y + 12, b.mist, 5); colher(jx - 3, y - 34, -.9, b.mist, 1); maos(BX + 32, 180, jx - 36, y - 60); },
    camadas: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var fs = b.f.concat(b.f, b.f).slice(0, Math.max(3, b.f.length)).slice(0, 5), n = fs.length, y = BANC - 2, h = 46 / n, i; for (i = 0; i < n; i++) { var q = sua(u * n * 1.15 - i); if (q > 0) ret(X - 43, y - (i + 1) * h - (1 - q) * 46, 86, h, 3, i % 2 && b.f.length === 1 ? esc2(fs[i].den, .35) : fs[i].den, esc2(fs[i].den, -.15), 1); } ret(X - 48, BANC - 52, 96, 52, 6, "rgba(255,255,255,.35)", "#8fb8d4", 2.6); maos(X - 50, BANC - 26, X + vai(t, 4) * 20, BANC - 70); },
    pacote: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var p = sua(u * 1.5 - .3); ret(X - 56, BANC - 6, 112, 5, 2, "#dfe3ee", "#8f8aa3", 1.6); b.f.slice(0, 4).forEach(function (f, i, L) { com(f, X + (i - (L.length - 1) / 2) * 20, BANC - 18, 1, 0); }); if (p > 0) { c.beginPath(); c.moveTo(X - 54, BANC - 4); c.quadraticCurveTo(X - 40, BANC - 44 * p - 4, X, BANC - 40 * p - 4); c.quadraticCurveTo(X + 40, BANC - 44 * p - 4, X + 54, BANC - 4); c.closePath(); c.globalAlpha = p; pinta("#dfe3ee", "#8f8aa3", 2.2); c.globalAlpha = 1; } maos(X - 50 + 38 * p, BANC - 12 - 34 * p, X + 50 - 38 * p, BANC - 12 - 34 * p); },
    molho: function (t, u, b) { base(t, { olha: 1 }); var y = BANC - 38, f = b.f.filter(function (x) { return !LIQ[x.tipo]; })[0] || b.f[0]; tigelaT(X, y, 46, "#c9e8f6"); for (var i = 0; i < 16; i++) elip(X - 30 + acaso(i) * 60, y + 2 + acaso(i + 3) * 4, 3 + u * 1.6, 2.2 + u, f.den, esc2(f.den, -.25), 1); tigelaF(X, y, 46, 38); if (u < .45) { lin(X + 10, y - 46, X + 10, y, "#8fcdec", 5); com({ tipo: "agua", cor: "#a9d8ee", den: "#c9e8f6" }, X - 8, y - 54, 1.5, 1.9); maos(X - 46, y + 8, X - 14, y - 58); } else maos(X - 46, y + 8, BX + 42, 176); },
    geladeira: function (t, u, b) {
      base(t, { olha: 1 }); var x = X + 30, y = BANC - 128, cg = /congel/.test(b.t); ret(x - 40, y, 82, 128, 9, "#ffffff", "#8fa8d8", 2.6); ret(x - 33, y + 7, 68, 114, 5, "#e3f2fc"); [40, 78].forEach(function (d) { lin(x - 33, y + d, x + 35, y + d, "#8fa8d8", 2.2); }); com({ tipo: "leite", cor: "#fff", den: "#fdfaf2" }, x - 16, y + 25, 1, 0); com({ tipo: "fruta", cor: "#dd4b45", den: "#f7eec2" }, x + 14, y + 29, .8, 0);
      var p = sua(u * 3), px = BX + 50 + (x - BX - 50) * p; if (p < 1 || u > 0) { tigelaT(px, y + 62, 19, b.mist); tigelaF(px, y + 62, 19, 14); } if (cg || u > .4) for (var i = 0; i < 7; i++) { var q = (t * .35 + acaso(i)) % 1; em(x - 28 + acaso(i + 2) * 58, y + 10 + q * 105, t + i, 1, function () { [0, 1.05, 2.1].forEach(function (a) { lin(-Math.cos(a) * 5, -Math.sin(a) * 5, Math.cos(a) * 5, Math.sin(a) * 5, "#8fc4ea", 1.8); }); }); }
      maos(BX - 28, 176, p < 1 ? px - 18 : BX + 42, p < 1 ? y + 70 : 172);
    },
    esperar: function (t, u, b) { base(t, { olha: 1 }); var cresce = /crescer/.test(b.t); tigelaT(X, BANC - 30, 40, b.mist); if (cresce) { c.beginPath(); c.ellipse(X, BANC - 30, 34, 6 + u * 22, 0, PI, 0); pinta("#f3e0b4", "#c9ac7a", 2); } tigelaF(X, BANC - 30, 40, 30); if (!cresce) { c.globalAlpha = 1 - u * .8; vapor(X, BANC - 46, t, 3); c.globalAlpha = 1; } var rx = X + 78, ry = BANC - 92; circ(rx, ry, 26, "#ffffff", ROXO, 5); for (var i = 0; i < 12; i++) circ(rx + Math.sin(i * PI / 6) * 19, ry + Math.cos(i * PI / 6) * 19, 1.3, TINTA); lin(rx, ry, rx + Math.sin(t * 3) * 16, ry - Math.cos(t * 3) * 16, TINTA, 3); lin(rx, ry, rx + Math.sin(t / 4) * 10, ry - Math.cos(t / 4) * 10, TINTA, 3.4); maos(BX - 16, 158, BX + 18, 156); },
    desligar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var des1 = u > .4; if (des1) ret(X - 46, BANC - 7, 92, 9, 3, "#57506b"); else fogo(X, t); var y = BANC - 56; panelaDes(X, y, b, t * (des1 ? .2 : 1), { cor: b.mist }); panelaFrente(X, y, b); ret(X - 24, BANC + 1, 48, 12, 4, "#efe9f7", "#8f8aa3", 1.6); em(X, BANC + 7, des1 ? 0 : 1.6 - sua(u * 2.5) * 1.6, 1.3, function () { circ(0, 0, 6, "#ffffff", "#d9536f", 2.6); lin(0, 0, 0, -5, "#d9536f", 2.4); }); if (des1 && /misture|junte/.test(b.t)) cai(b, t, X, y - 52, y); else if (des1) txt("fogo desligado", X, y - 28, 15); maos(X - 56, y + 14, X + 9, BANC + 2); },
    provar: function (t, u, b) { base(t, { olha: .6, boca: u > .5 ? "" : "o" }); noPrato(b, X + 20, BANC - 14, t); vapor(X + 20, BANC - 34, t, 3); braco(BX, -1, BX + 34, 168); var x = BX + 42; colher(x, 156, -1.1, b.mist, 1); braco(BX, 1, x + 38, 138); if (u > .3) { circ(BX + 34, 168, 9 + Math.abs(vai(t, 4)) * 4, null, "#f7b6c8", 2.6); txt("morno, nunca quente", X + 16, 92, 14); } },
    testar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); var k = 1 - Math.abs(vai(t, 3)) * .5, y = BANC - 70; tabua(X, BANC, 110); pedacos(b, X, BANC - 12, 70, 9, 9); em(X, y, 0, 1, function () { ret(-15 - (1 - k) * 8, -13 * k, 30 + (1 - k) * 16, 26 * k, 5, b.f[0].den, esc2(b.f[0].den, -.25)); }); txt("amassa fácil?", X + 6, y - 44, 15); maos(X - 6, y + 15 * k + 5, X + 4, y - 15 * k - 5); },
    montar: function (t, u, b) { base(t, { olha: 1, baixo: 1 }); elip(X, BANC - 8, 64, 13, "#ffffff", "#b18be8", 2.6); elip(X, BANC - 9, 50, 8.6, "#f3ecfb"); var fs = b.f.slice(0, 4), n = fs.length; if (b.massa && !b.novo) { c.beginPath(); c.ellipse(X, BANC - 9, 30, 16 * sua(u * 2), 0, PI, 0); pinta(b.mist, esc2(b.mist, -.2), 1.6); } else fs.forEach(function (f, i) { var q = sua(u * (n + 1) - i), x = X + (n === 1 ? 0 : -36 + i * (72 / (n - 1))); for (var k = 0; k < 6; k++) if (q > 0) cubo(x - 9 + acaso(k + i * 7) * 18, BANC - 13 - acaso(k + 9) * 8 - (1 - q) * 46, 7, f.den, k); }); var j = Math.min(n - 1, u * (n + 1) | 0), hx1 = X + (n === 1 ? 0 : -36 + j * (72 / Math.max(1, n - 1))); colher(hx1, BANC - 44, .6, null, 1); maos(X - 64, BANC - 12, hx1 + 24, BANC - 82); },
    servir: function (t, u, b) {
      fundo(); var bx = 84; boneco(bx, t, { olha: 1 }); var cx = 286, cy = BANC - 52, bo = crianca(cx, cy, t, b.idade, 1); bancada2(); var q = (t % 2.4) / 2.4, p = Math.sin(lim(q * 1.4) * PI), x0 = 214, y0 = BANC - 14;
      if (b.beb || /copo|copinho|gelad/.test(b.t)) { var gx = x0 + 6, gy = BANC - 32; em(gx + 34 * p, gy - 22 * p, .5 * p, 1, function () { des("M-10 -15 H10 L8 15 H-8Z", "rgba(255,255,255,.8)", "#8fb8d4", 2.2); des("M-9 -8 H9 L7.6 14 H-7.6Z", b.mist || "#f59a23"); }); braco(bx, -1, bx - 24, 172); braco(bx, 1, gx + 34 * p - 9, gy - 22 * p); }
      else { noPrato(b, x0 - 8, y0, t); var ex = x0 + (bo.x - x0) * p, ey = y0 - 10 + (bo.y - y0 + 10) * p; em(ex, ey, 1.2, 1, function () { lin(0, 4, 0, 44, "#8f8aa3", 4); elip(0, 0, 5.4, 8, "#c9c4d8", "#8f8aa3", 1.6); }); if (p > .05 && q < .5) circ(ex, ey - 2, 5, b.massa ? b.mist : b.f[0].den); braco(bx, -1, bx - 24, 172); braco(bx, 1, ex - 38, ey + 15); }
    },
    nao: function (t, u, b) { base(t, { olha: 1, boca: "nao" }); var x = X + 10, y = BANC - 56; if (/liquidificador/.test(b.t)) { ret(x - 22, BANC - 24, 44, 24, 6, ROXO, "#6d45b0", 2.4); des("M" + (x - 26) + " " + (BANC - 88) + " H" + (x + 26) + " L" + (x + 18) + " " + (BANC - 24) + " H" + (x - 18) + "Z", "rgba(255,255,255,.8)", "#8fb8d4", 2.4); } else if (/adoce/.test(b.t)) { com({ tipo: "farinha", cor: "#faf4e6", den: "#faf4e6" }, x, y + 8, 2.6, 0); txt("açúcar", x, y + 12, 12, "#8a6a3a"); } else com(b.f[0], x, y, 2.2, 0); var k = 1 + vai(t, 4) * .04; circ(x, y, 50 * k, null, "#d9365e", 7); lin(x - 35 * k, y - 35 * k, x + 35 * k, y + 35 * k, "#d9365e", 7); maos(BX - 26, 172, BX + 40 + vai(t, 8) * 5, 112); },
    dica: function (t, u, b) { base(t, { olha: 1 }); var x = X + 14, y = BANC - 84, k = .6 + vai(t, 4) * .25; for (var i = 0; i < 8; i++) { var a = i * PI / 4; c.globalAlpha = k; lin(x + Math.cos(a) * 34, y + Math.sin(a) * 34, x + Math.cos(a) * 44, y + Math.sin(a) * 44, "#f5b72c", 4); } c.globalAlpha = 1; circ(x, y, 25, "#ffe9a3", "#e0a21c", 3); ret(x - 11, y + 22, 22, 14, 4, "#8f8aa3"); des("M" + (x - 8) + " " + (y + 4) + " l5 -9 l6 9 l5 -9", null, "#e0a21c", 3); com(b.f[0], x, BANC - 16, 1, 0); maos(BX - 26, 172, BX + 50, 116 + vai(t, 4) * 3); },
    pronto: function (t, u, b) {
      fundo(); boneco(76, t, { olha: 1 }); crianca(300, BANC - 52, t, b.idade, 1); bancada2(); var p = sua(t * 1.6), w = 118, h = 88.5, x = 126, y = BANC - 6 - h - Math.sin(lim(t * 1.6) * PI) * 12, img = prato(b.r);
      ret(x - 5, y - 5, w + 10, h + 10, 12, "#ffffff", "#c9adf2", 3); if (img.complete && img.naturalWidth) { c.save(); ret(x, y, w, h, 8); c.clip(); c.drawImage(img, x, y, w, h); c.restore(); }
      for (var i = 0; i < 16; i++) { var q = (t * .35 + acaso(i)) % 1; em(acaso(i + 4) * W, q * BANC, t * 2 + i, 1, function () { ret(-3, -2, 6, 4, 1, ["#f7b6c8", "#ffe08a", ROXO, "#8fcdec"][i % 4]); }); }
      txt("Prontinho!", 185, 34, 27); braco(76, -1, 44, 92 + vai(t, 7) * 5); braco(76, 1, x - 3, y + 50); c.globalAlpha = p; c.globalAlpha = 1;
    }
  };
  function bancada2() { ret(-4, BANC, 262, 14, 4, "#ffffff", "#d9c4f7", 2); c.fillStyle = "#e5d5fa"; c.fillRect(0, BANC + 14, 252, H); lin(252, BANC + 12, 252, H, "#d3bdf3", 2); }
  function des2tampa(x, y) { em(x, y, 0, 1, function () { des("M-45 0 Q0 -24 45 0Z", "#d9c4f7", "#6d45b0", 2.4); circ(0, -16, 5, "#57506b"); }); }
  function des2esp(x, y, a, cor) { c.beginPath(); c.ellipse(x, y, 24, 4.4, 0, a, a + 4.2); pinta(null, cor, 2.6); c.beginPath(); c.ellipse(x, y, 12, 2.2, 0, a + 2, a + 6); pinta(null, cor, 2.4); }
  var IMGS = {};
  function prato(r) { // a ilustração da própria receita, com as cores claras do app
    if (IMGS[r.id]) return IMGS[r.id];
    var s = IL.receita(r), V = { "--il-bg": "#f3ebfd", "--il-shadow": "rgba(75,43,127,.16)", "--il-plate": "#ffffff", "--il-plate-in": "#f6f0fd", "--il-rim": "#cdb6ef", "--il-accent": "#b18be8", "--il-dot": "#e3d3f8", "--il-glass": "#ffffff", "--il-metal": "#dfe3ee", "--il-metal-edge": "#8f8aa3", "--il-board": "#e8c391", "--il-board-edge": "#c99a5f", "--il-ink": TINTA, "--il-ruler": "#ffe9a3" };
    s = s.replace(/var\((--il-[a-z-]+)\)/g, function (z, n) { return V[n] || "#d9c4f7"; }).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" ');
    var i = new Image(); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s); IMGS = {}; IMGS[r.id] = i; return i;
  }
  function quadro(ctx, b, t) { // desenha um instante de uma cena
    c = ctx; var k = ctx.canvas.width / W; c.setTransform(k, 0, 0, k, 0, 0); c.lineCap = "round"; c.lineJoin = "round"; c.globalAlpha = 1;
    (CENAS[b.cena] || CENAS.dica)(t, lim(t / b.dur), b); selo(b, t);
  }

  /* ---------- musiquinha ----------
     melodia própria, tocada nota por nota pelo celular (sem arquivo de som). 8 compassos de 8 tempos, em repetição */
  var MUS = (function () {
    var TEMPO = .27, ac = null, geral = null, rel = 0, passo = 0, prox = 0;
    var MEL = [76,0,79,0,84,0,79,76, 72,0,76,0,81,0,79,0, 77,0,81,0,84,81,77,0, 79,0,74,0,79,0,0,0, 76,0,79,0,84,0,86,84, 81,0,79,0,76,0,72,0, 77,0,76,0,74,0,79,0, 72,0,76,0,72,0,0,0];
    var ACO = [[48, 64, 67], [45, 60, 64], [41, 60, 65], [43, 59, 62], [48, 64, 67], [45, 60, 64], [43, 59, 65], [48, 60, 64]];
    function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
    function nota(a, saida, n, t, vol, dura, tipo) {
      var g = a.createGain(), o = a.createOscillator(); o.type = tipo || "sine"; o.frequency.value = hz(n); o.connect(g); g.connect(saida);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + dura); o.start(t); o.stop(t + dura + .02);
    }
    function tempo(a, saida, k, t) { // tudo o que soa num tempo
      k = k % MEL.length; var m = MEL[k], c = ACO[k >> 3], b = k % 8;
      if (m) { nota(a, saida, m, t, .2, 1); nota(a, saida, m + 12, t, .055, .45); nota(a, saida, m + 24, t, .018, .18); }
      if (b === 0 || b === 4) nota(a, saida, c[0], t, .16, .7, "triangle");
      if (b === 2 || b === 6) { nota(a, saida, c[1], t, .06, .35, "triangle"); nota(a, saida, c[2], t, .06, .35, "triangle"); }
    }
    function ligada() { try { return localStorage.getItem("babyli:musica") !== "0"; } catch (e) { return true; } }
    function agenda() { if (prox < ac.currentTime) prox = ac.currentTime + .05; while (prox < ac.currentTime + .45) { tempo(ac, geral, passo++, prox); prox += TEMPO; } }
    function tocar() {
      if (rel || !ligada()) return;
      try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state !== "running") ac.resume();
        geral = ac.createGain(); geral.gain.setValueAtTime(.0001, ac.currentTime); geral.gain.linearRampToValueAtTime(1.3, ac.currentTime + .25); geral.connect(ac.destination);
        prox = ac.currentTime + .08; agenda(); rel = setInterval(agenda, 150);
      } catch (e) { rel = 0; }
    }
    function parar(doInicio) {
      if (doInicio) passo = 0; if (!rel) return; clearInterval(rel); rel = 0; var g = geral, t = ac.currentTime;
      g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + .3); setTimeout(function () { g.disconnect(); if (!rel && ac.state === "running") ac.suspend(); }, 400);
    }
    function mudar(sim) { try { localStorage.setItem("babyli:musica", sim ? "1" : "0"); } catch (e) {} }
    return { tocar: tocar, parar: parar, ligada: ligada, mudar: mudar, tocando: function () { return !!rel; }, tempo: tempo, TEMPO: TEMPO, TOTAL: MEL.length };
  })();
  function botaoSom(b) { var s = MUS.ligada(); b.innerHTML = s ? ICO.som : ICO.mudo; b.setAttribute("aria-label", s ? "Desligar a música" : "Ligar a música"); b.classList.toggle("mudo", !s); }

  /* ---------- player ---------- */
  var atual = null;
  function legenda(r, b) {
    if (b.passo === 0) return '<b class="vnum">Ingredientes</b><p>Separe: ' + b.f.map(function (f) { return f.nome; }).filter(Boolean).length + ' ingredientes principais. A lista completa está logo abaixo.</p>';
    if (b.passo > r.p.length) return '<b class="vnum">Pronto</b><p>Espere amornar, confira a temperatura e bom apetite!</p>';
    var p = r.p[b.passo - 1]; return '<b class="vnum">Passo ' + b.passo + ' de ' + r.p.length + '</b><p>' + p.slice(0, b.ini) + '<mark>' + p.slice(b.ini, b.fim) + '</mark>' + p.slice(b.fim) + '</p>';
  }
  function caixa(r, passo) { // passo = número: só aquele passo, repetindo
    var um = passo != null;
    return '<div class="video' + (um ? ' vum' : '') + '" data-video="' + r.id + '"' + (um ? ' data-vpasso="' + passo + '"' : '') + '><div class="vtela"><canvas width="720" height="540" role="img" aria-label="Animação: ' + (um ? 'palitinho fazendo o passo ' + passo : 'palitinho preparando ' + String(r.n).replace(/"/g, "")) + '"></canvas>' +
      '<button type="button" class="vplay" data-vplay aria-label="' + (um ? 'Continuar a animação' : 'Ver o vídeo da receita') + '"><span>' + ICO.play + '</span>' + (um ? '' : '<b>Ver como faz</b>') + '</button>' + '<button type="button" class="vsom" data-vsom></button>' + '</div>' +
      (um ? '' : '<div class="vbarra" role="group" aria-label="Ir para um passo">' + r.p.concat("").map(function (x, i) { var n = i + 1; return '<button type="button" data-vir="' + n + '" aria-label="' + (n > r.p.length ? 'Final' : 'Passo ' + n) + '"><i></i></button>'; }).join("") + '</div>' +
        '<div class="vleg"></div><div class="vctl"><button type="button" class="iconbtn" data-vant aria-label="Passo anterior">' + ICO.ant + '</button><button type="button" class="btn" data-vtoca>' + ICO.play + '<span>Assistir</span></button><button type="button" class="iconbtn" data-vprox aria-label="Próximo passo">' + ICO.prox + '</button></div>') + '</div>';
  }
  var ICO = { som: '<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>', mudo: '<svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M16 9.500l5 5M21 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor"/></svg>', pausa: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" fill="currentColor"/></svg>',
    ant: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>', prox: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
  function ligar(el, r) {
    var seguia = atual && atual.um && atual.toca; if (atual) atual.toca = false;
    var passo = el.dataset.vpasso ? +el.dataset.vpasso : null, cs = roteiro(r); if (passo != null) cs = cs.filter(function (b) { return b.passo === passo; });
    var v = { el: el, r: r, cs: cs, i: 0, t: 0, toca: false, um: passo != null, ctx: el.querySelector("canvas").getContext("2d"), ult: 0, leg: -1 }; el.__v = v; atual = v;
    if (!(v.um && seguia)) MUS.parar(1); // entre um passo e outro a música segue sem cortar
    botaoSom(el.querySelector("[data-vsom]"));
    prato(r).onload = function () { if (!v.toca && el.isConnected) pinta1(v); };
    if (v.um) { pinta1(v, 1.2); if (!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) tocar(v); }
    else { v.i = cs.length - 1; quadro(v.ctx, cs[v.i], 2); v.capa = 1; mostra(v); }
    return v;
  }
  function pinta1(v, t) { quadro(v.ctx, v.cs[v.i], t == null ? (v.capa ? 2 : v.t) : t); }
  function mostra(v) {
    v.el.classList.toggle("tocando", v.toca); if (v.um) return;
    var b = v.cs[v.i], L = v.el.querySelector(".vleg");
    if (v.capa) L.innerHTML = '<p class="muted">Um videozinho de ' + dura(v.cs) + ' com todos os passos.</p>'; else if (v.leg !== v.i) L.innerHTML = legenda(v.r, b); v.leg = v.capa ? -1 : v.i;
    var bt = v.el.querySelector("[data-vtoca]"); bt.innerHTML = v.toca ? ICO.pausa + "<span>Pausar</span>" : ICO.play + "<span>" + (v.capa ? "Assistir" : v.fim ? "Ver de novo" : "Continuar") + "</span>";
  }
  function dura(cs) { var s = Math.round(cs.reduce(function (a, b) { return a + b.dur; }, 0) / 5) * 5; return s < 60 ? s + " segundos" : Math.floor(s / 60) + " min" + (s % 60 ? " e " + s % 60 + " s" : ""); }
  function barra(v) {
    if (v.um) return; var b = v.cs[v.i];
    v.el.querySelectorAll(".vbarra i").forEach(function (x, k) { var n = k + 1, f = 0; if (!v.capa) { if (n < b.passo) f = 1; else if (n === b.passo) { var tot = 0, ja = 0; v.cs.forEach(function (z, j) { if (z.passo === n) { tot += z.dur; if (j < v.i) ja += z.dur; } }); f = (ja + v.t) / tot; } } x.style.transform = "scaleX(" + Math.min(1, f).toFixed(3) + ")"; });
  }
  function acorda(v) { if (v.um || v.wl || !navigator.wakeLock) return; navigator.wakeLock.request("screen").then(function (w) { if (!v.toca) return w.release(); v.wl = w; }).catch(function () {}); }
  function dorme(v) { if (v.wl) { try { v.wl.release(); } catch (e) {} v.wl = null; } }
  function tocar(v) {
    if (v.toca) return; if (v.capa || v.fim) { v.i = 0; v.t = 0; } MUS.tocar(); v.capa = 0; v.fim = 0; v.toca = true; v.ult = 0; v.vez = (v.vez || 0) + 1; var vez = v.vez; acorda(v); mostra(v);
    requestAnimationFrame(function passo(agora) {
      if (!v.el.isConnected) { v.toca = false; dorme(v); if (atual === v) MUS.parar(1); return; } if (!v.toca || v.vez !== vez) return;
      var dt = v.ult ? Math.min(.1, (agora - v.ult) / 1000) : 0; v.ult = agora; v.t += dt;
      if (v.t >= v.cs[v.i].dur) { if (v.i < v.cs.length - 1) { v.i++; v.t = 0; mostra(v); } else if (v.um) { v.i = 0; v.t = 0; } else { v.t = v.cs[v.i].dur; v.fim = 1; pinta1(v); barra(v); parar(v); return; } }
      pinta1(v); barra(v); requestAnimationFrame(passo);
    });
  }
  function parar(v) { v.toca = false; dorme(v); MUS.parar(v.fim); mostra(v); }
  function irPara(v, n) { n = Math.max(0, Math.min(v.r.p.length + 1, n)); for (var i = 0; i < v.cs.length; i++) if (v.cs[i].passo === n) break; v.capa = 0; v.fim = 0; v.i = i; v.t = 0; mostra(v); pinta1(v, v.toca ? 0 : 1.2); barra(v); if (!v.toca) tocar(v); }
  function montar(raiz, r) { var el = raiz.querySelector(".video"); if (el) ligar(el, r); }
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("click", function (ev) {
      var el = ev.target.closest && ev.target.closest(".video"); if (!el || !el.__v) return; var v = el.__v, b = ev.target.closest("button"), d = b ? b.dataset : {};
      if ("vsom" in d) { MUS.mudar(!MUS.ligada()); botaoSom(b); if (MUS.ligada()) { if (v.toca) MUS.tocar(); } else MUS.parar(); return; }
      if (d.vir) return irPara(v, +d.vir);
      if ("vant" in d) return irPara(v, v.capa ? 0 : v.cs[v.i].passo - 1);
      if ("vprox" in d) return irPara(v, v.capa ? 1 : v.cs[v.i].passo + 1);
      if ("vplay" in d || "vtoca" in d || ev.target.closest(".vtela")) v.toca ? parar(v) : tocar(v);
    });
    document.addEventListener("visibilitychange", function () { if (!atual || !atual.toca) return; if (!atual.um) { if (document.hidden) parar(atual); } else if (document.hidden) MUS.parar(); else if (atual.el.isConnected) MUS.tocar(); });
  }
  return { alimentos: alimentos, comidaSVG: comidaSVG, media: media, roteiro: roteiro, quadro: quadro, caixa: caixa, montar: montar, CENAS: CENAS, MUS: MUS };
})();
