/* BabyLi: desenhos próprios (SVG). DES.cena(id) = imagem de cada cuidado; DES.fruta(id) = fruta da semana de gravidez. */
var DES = (function () {
  var P = "#f8cdae", PS = "#eab08c", H = "#7c4a31", H2 = "#5f3622", R = "#ffb9b0", L = "#8a62cf", LC = "#cdb8f2", LE = "#5a2ea6", B = "#fff", K = "#3a2430";
  function g(x, y, s, r, c) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ') scale(' + (s || 1) + ')">' + c + '</g>'; }
  function p(d, f, o) { return '<path d="' + d + '" fill="' + (f || "none") + '"' + (o || "") + '/>'; }
  function t(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function c(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o || "") + '/>'; }
  function e(x, y, a, b, f, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (o || "") + '/>'; }
  function q(x, y, w, h, r, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (o || "") + '/>'; }
  /* cabeça do bebê, centro em 0,0 e raio de uns 23 */
  function cab(olho, boca) {
    var o = olho === "fecha" ? t("M-11 5q3.500 3.500 7 0M4 5q3.500 3.500 7 0", K, 1.7) : olho === "chora" ? t("M-11 3l6 2.500-6 2M11 3l-6 2.500 6 2", K, 1.700)
      : e(-7.500, 4, 2.800, 3.500, K) + e(7.500, 4, 2.800, 3.500, K) + c(-6.600, 2.800, 1, B) + c(8.400, 2.800, 1, B);
    var b = boca === "ri" ? p("M-5.500 11.500q5.500 1.500 11 0q-1 6.500-5.500 6.500t-5.500-6.500z", "#a5434a") : boca === "chora" ? e(0, 15, 4.600, 3.800, "#a5434a") : boca === "mama" ? c(0, 13, 2, "#c7686a") : t("M-4 12.500q4 3.500 8 0", "#a5434a", 1.800);
    return c(-20.500, 5, 4.800, P) + c(20.500, 5, 4.800, P) + c(-20.500, 5, 2.300, PS) + c(20.500, 5, 2.300, PS) + e(0, 0, 21.500, 22.500, H) + e(0, 4, 20, 18.800, P) +
      p("M-21 2C-23-18-9-27 3-25.500C16-24.500 23-14 21 2C18-6 13-10 7-10.500C-2-7-14-9-21 2z", H) + t("M2-25q-1-5-6-5M5-25q3-4 7-3", H, 2.400) +
      e(-12.500, 11, 3.800, 2.600, R, ' opacity=".8"') + e(12.500, 11, 3.800, 2.600, R, ' opacity=".8"') + o + e(0, 8.200, 1.700, 1.200, PS) + b;
  }
  /* bebê sentado de frente; pés em y=62 */
  function sentado(olho, boca, roupa) {
    var so = roupa === "fralda";
    return e(-17, 53, 15, 8.500, P) + e(17, 53, 15, 8.500, P) + c(-29, 56, 6.500, P) + c(29, 56, 6.500, P) + p("M-15 20q15-6 30 0l5 34q-20 9-40 0z", so ? P : roupa) +
      (so ? p("M-19 40q19 6 38 0l1 14q-20 10-40 0z", B, ' stroke="' + LC + '" stroke-width="1.500"') + c(0, 34, 1.300, PS) : t("M-9 19v7M9 19v7", B, 2.500)) +
      t("M-15 25q-10 8-8 20M15 25q10 8 8 20", P, 8.500) + g(0, 0, 1, 0, cab(olho, boca));
  }
  function mae(olhar) { /* cabeça da mãe */
    return p("M-24 6C-28-24-12-32 0-32S28-24 24 6q2 26-6 34h-36q-8-8-6-34z", H2) + e(0, 2, 18.500, 20, P) + p("M-19 0C-17-16-8-20 2-20q14 0 17 20-8-10-17-11-10 2-21 11z", H2) +
      (olhar === "abre" ? e(-7, 3, 2, 2.600, K) + e(7, 3, 2, 2.600, K) : t("M-10 4q3 2.800 6 0M4 4q3 2.800 6 0", K, 1.600)) + e(-11, 9.500, 3.200, 2.200, R, ' opacity=".7"') + e(11, 9.500, 3.200, 2.200, R, ' opacity=".7"') + t("M-4.500 11.500q4.500 4 9 0", "#a5434a", 1.800);
  }
  function gravida(cor) { /* em pé, de meio corpo, barriga à direita; base em y=100 */
    return p("M-20 34q20-8 36 0q6 14 8 22q18 12 10 32q-3 9-12 12h-44q-6-34 2-66z", cor || L) + g(0, 0, .95, 0, mae()) + t("M-17 42q-10 20 4 32q12 8 26 2", P, 8.500) + t("M15 40q14 8 16 18", P, 8) + p("M12 70c-5-4-7-6-7-9a4 4 0 0 1 7-2a4 4 0 0 1 7 2c0 3-2 5-7 9z", B, ' opacity=".9"');
  }
  function chao(f) { return p("M0 122h200v38H0z", f || "var(--il-board)"); }
  function estr(x, y, s) { return g(x, y, s, 0, p("M0-6l1.700 4.300L6 0 1.700 1.700 0 6-1.700 1.700-6 0-1.700-1.700z", "#f5cf6b")); }
  function cor(x, y, s, f) { return g(x, y, s, 0, p("M0 7C-6 3-8 0-8-3A4.300 4.300 0 0 1 0-5A4.300 4.300 0 0 1 8-3C8 0 6 3 0 7z", f || "#f08fa0")); }
  function bolhas(l) { return l.map(function (b) { return c(b[0], b[1], b[2], "#ffffff", ' fill-opacity=".9" stroke="#bcd9f2" stroke-width="1.500"'); }).join(""); }

  var C = {
    sono: function () {
      return q(0, 0, 200, 160, 0, "#41306b") + estr(24, 26, 1.200) + estr(60, 16, .8) + estr(176, 58, .9) + estr(118, 20, .7) + p("M168 14a17 17 0 1 0 12 26a15 15 0 0 1-12-26z", "#f7dc8b") +
        q(28, 50, 144, 96, 16, "#c9a27c") + q(37, 59, 126, 78, 9, "#f7f2ff") + p("M37 124h126v4a9 9 0 0 1-9 9H46a9 9 0 0 1-9-9z", "#e3d6f7") +
        g(76, 98, 1, -90, p("M-17 22q17-5 34 0l6 44q0 12-23 12t-23-12z", L) + estr(-6, 46, .7) + estr(8, 58, .7) + estr(3, 34, .6) + t("M-15 27q-12-6-11-20M15 27q12-6 11-20", P, 8) + cab("fecha")) + '<g fill="#cdb8f2" font-family="Lora,Georgia,serif" font-weight="700"><text x="100" y="48" font-size="15">z</text><text x="112" y="38" font-size="19">z</text></g>';
    },
    amamentacao: function () {
      return c(100, 80, 74, "var(--il-board)", ' opacity=".6"') + p("M46 160q0-68 54-70q54 2 54 70z", LC) + g(96, 50, 1.150, 6, mae()) + p("M84 160q-26-34-8-54l30 8q30 0 34 46z", L) +
        g(92, 116, 1, 0, p("M8 0q42-12 62 14q6 18-12 24q-34 6-58-16z", "#fff", ' stroke="' + LC + '" stroke-width="2"')) + g(88, 114, .82, -28, cab("fecha", "mama")) + t("M152 124q-6 26-44 24", P, 11) + cor(164, 44, 1.200) + cor(34, 62, .9);
    },
    colica: function () {
      return chao() + e(100, 128, 74, 16, "#fff") + g(66, 92, 1.050, -90, p("M-17 22q17-5 34 0l4 46q-21 9-42 0z", "#f3b7c6") + t("M-9 66q-4 14-14 18M9 66q4 14 14 18", P, 10) + t("M-15 27q-14 0-17-12M15 27q14 0 17-12", P, 8) + cab("chora", "chora")) +
        t("M112 80a13 13 0 1 1-9 5", LE, 3.200) + p("M98 78l9 1-5 9z", LE) + p("M57 62q4 7 0 10q-5-3 0-10zM74 58q4 7 0 10q-5-3 0-10z", "#7fb8ea") + p("M124 34q22-6 34 8l6 24q-2 10-12 6l-24 2q-14-2-12-12z", P) + t("M126 62l-10 2M128 68l-9 5M132 72l-7 6", P, 7);
    },
    banho: function () {
      return q(0, 0, 200, 160, 0, "#dcecfa") + p("M0 122h200v38H0z", "#b9d8f1") + g(100, 62, 1.150, 0, sentado("abre", "ri", "fralda")) + p("M34 92h132q2 46-34 48H68q-36-2-34-48z", "#fff", ' stroke="' + LC + '" stroke-width="2.500"') + q(27, 86, 146, 11, 5.500, L) +
        bolhas([[50, 84, 10], [66, 79, 8], [82, 84, 9], [122, 83, 9], [138, 78, 11], [154, 85, 8], [38, 56, 6], [160, 44, 7], [150, 26, 4], [48, 32, 4]]) + bolhas([[92, 40, 6], [104, 36, 7]]) + g(58, 112, 1, 0, e(0, 6, 15, 9, "#ffd35c") + c(9, -5, 8, "#ffd35c") + p("M16-5l8 2-8 4z", "#f08a3c") + c(11, -7, 1.500, K));
    },
    fraldas: function () {
      return chao() + g(70, 66, 1.150, 0, sentado("abre", "ri", "fralda")) + g(150, 104, 1, 0, q(-24, -6, 48, 12, 5, "#fff", ' stroke="' + LC + '" stroke-width="2"') + q(-24, 7, 48, 12, 5, "#fff", ' stroke="' + LC + '" stroke-width="2"') + q(-24, 20, 48, 12, 5, "#fff", ' stroke="' + LC + '" stroke-width="2"') + cor(0, 13, .6, L)) + g(152, 70, 1, 8, q(-9, -20, 18, 34, 4, LC) + q(-6, 14, 12, 7, 2, LE) + p("M-4-6h8M0-10v8", "none", ' stroke="#fff" stroke-width="3" stroke-linecap="round"'));
    },
    umbigo: function () {
      return p("M36 0Q26 70 40 160H160Q174 70 164 0z", P) + t("M36 0Q26 60 38 118M164 0Q174 60 162 118", PS, 2.500) + p("M34 112q66 20 132 0l-4 48H38z", "#fff", ' stroke="' + LC + '" stroke-width="2.500"') + p("M34 112q66 20 132 0l-1 13q-65 18-130 0z", "#e7dbf9") + q(38, 128, 17, 9, 3, LC) + q(145, 128, 17, 9, 3, LC) +
        c(100, 72, 13, PS, ' opacity=".55"') + p("M95 74q-1-12 5-14t6 14z", "#a8765a") + g(100, 60, 1, 0, q(-15, -5, 30, 8, 3, "#ffd35c") + q(-15, -5, 30, 3, 1.500, "#f0b93a")) + g(144, 46, 1, -38, q(-30, -2, 52, 4, 2, "#8fb7de") + e(-30, 0, 8, 5, "#fff", ' stroke="#cfdcea" stroke-width="1.500"')) + t("M66 40q-8 8-6 18M134 92q6-4 8-12", PS, 2);
    },
    higiene: function () {
      return chao() + g(100, 78, 1.900, 0, cab("abre", "ri")) + g(36, 92, 1, -8, q(-11, -18, 22, 40, 5, "#fff", ' stroke="#9cc6ea" stroke-width="2"') + q(-11, -4, 22, 14, 0, "#9cc6ea") + p("M-6-18l3-14h6l3 14z", LE)) + g(166, 92, 1, 14, t("M-7 6L6-26M7 6L-6-26", "#a9a2ba", 4.500) + c(-9, 13, 7, "none", ' stroke="' + L + '" stroke-width="4.500"') + c(9, 13, 7, "none", ' stroke="' + L + '" stroke-width="4.500"') + c(0, -9, 2, "#fff")) + estr(40, 34, 1.200) + estr(160, 34, 1.200);
    },
    desfralde: function () {
      return chao() + q(18, 26, 40, 32, 5, "#fff", ' stroke="' + LC + '" stroke-width="2"') + estr(30, 42, 1) + estr(46, 42, 1) + g(104, 62, 1.150, 0, sentado("abre", "ri", "#7fb8ea")) + p("M64 112h80q0 34-24 34H88q-24 0-24-34z", L) + q(58, 104, 92, 11, 5.500, LC) + g(172, 122, 1, 0, c(0, 0, 14, "#fff", ' stroke="' + LC + '" stroke-width="2"') + c(0, 0, 5, LC) + p("M12 6h10v16H8z", "#fff", ' stroke="' + LC + '" stroke-width="2"'));
    },
    casa: function () {
      return chao() + g(74, 74, 1.050, 0, sentado("abre", "", "#f3b7c6")) + '<g stroke="#c9a27c" stroke-width="6" stroke-linecap="round"><path d="M14 88h120M14 142h120"/><path d="M20 88v54M43 88v54M66 88v54M89 88v54M112 88v54M130 80v66" stroke-width="5"/></g>' + q(150, 92, 34, 34, 7, "#fff", ' stroke="' + LC + '" stroke-width="2.500"') + c(167, 109, 10, LC) + t("M162 109l4 4 7-8", LE, 3) +
        p("M160 20l22 8v16q0 16-22 25q-22-9-22-25V28z", L) + t("M150 43l8 8 13-15", "#fff", 5);
    },
    carro: function () {
      return q(0, 0, 200, 160, 0, "#dcecfa") + p("M10 118V70q0-14 14-18l28-34q6-6 16-6h78q12 0 18 10l22 44q4 6 4 14v38z", LC) + p("M66 24h74q8 0 12 8l16 34H40l18-36q3-6 8-6z", "#f4f9ff") + p("M0 128h200v32H0z", "#a99bc4") + c(48, 126, 17, K) + c(48, 126, 8, "#d6d1e0") + c(154, 126, 17, K) + c(154, 126, 8, "#d6d1e0") +
        p("M66 46q34-22 68 0l6 50q-40 26-80 0z", LE) + p("M74 54q26-14 52 0l4 38q-30 16-60 0z", L) + g(100, 60, .82, 0, p("M-16 20q16-6 32 0l6 26q-22 9-44 0z", "#ffd98a") + t("M-15 25q-9 6-5 16M15 25q9 6 5 16", P, 8) + t("M-9 20L0 34L9 20M0 34v14", K, 3.500) + q(-5, 31, 10, 8, 2, "#d8485a") + cab("abre", "ri"));
    },
    sol: function () {
      var raios = ""; for (var i = 0; i < 8; i++) raios += '<path d="M0-25v-9" stroke="#ffc83d" stroke-width="5" stroke-linecap="round" transform="rotate(' + i * 45 + ')"/>';
      return q(0, 0, 200, 160, 0, "#dff0fb") + p("M0 122q100-16 200 0v38H0z", "#f3dfb0") + g(162, 38, .95, 0, c(0, 0, 18, "#ffd35c") + raios) + g(86, 78, 1.080, 0, sentado("abre", "ri", "#7fc9b4") + p("M-24-6q0-24 24-24t24 24z", "#fff") + e(0, -6, 33, 7, "#fff", ' stroke="' + LC + '" stroke-width="2"') + q(-24, -13, 48, 6, 2, L)) + g(154, 116, 1, 6, q(-12, -26, 24, 44, 6, "#ffb84d") + q(-8, -36, 16, 11, 3, "#fff") + c(0, -6, 7, "#fff"));
    },
    telas: function () {
      return chao() + g(62, 72, 1.100, 0, sentado("abre", "ri", LC) + p("M-26 30q13-6 26 2q13-8 26-2v22q-13-6-26 2q-13-8-26-2z", "#fff", ' stroke="' + LE + '" stroke-width="2"') + t("M0 32v22", LE, 2) + cor(-13, 40, .7) + estr(13, 40, .9)) + g(150, 74, 1, 6, q(-22, -36, 44, 74, 8, K) + q(-17, -28, 34, 56, 3, "#9cc6ea") + p("M-5-10l13 9-13 9z", "#fff")) + c(150, 74, 42, "none", ' stroke="#d8485a" stroke-width="7"') + t("M121 104l58-60", "#d8485a", 7);
    },
    brincar: function () {
      return chao() + g(100, 66, 1.150, 0, sentado("abre", "ri", "#f3b7c6")) + q(18, 116, 28, 28, 5, "#7fb8ea") + q(47, 116, 28, 28, 5, "#ffd35c") + q(32, 87, 28, 28, 5, L) + '<g fill="#fff" font-family="Figtree,sans-serif" font-weight="800" font-size="18" text-anchor="middle"><text x="32" y="137">B</text><text x="61" y="137">L</text><text x="46" y="108">A</text></g>' + c(162, 126, 19, "#f08a7a") + p("M143.500 122q18.500-12 37 0v8q-18.500-12-37 0z", "#fff") + t("M150 50q8-8 16 0M158 34q8-8 16 0", LC, 3.500) + estr(34, 40, 1.300);
    },
    /* gravidez */
    gcomer: function () { return chao() + g(62, 48, 1.120, 0, gravida()) + e(148, 126, 40, 12, "#fff") + e(148, 124, 32, 8, "#efe6fb") + c(134, 116, 10, "#e2574c") + c(152, 112, 11, "#8cc152") + e(166, 118, 10, 6, "#ffb84d") + t("M134 107q1-5 5-6", "#5b8a34", 2.500) + q(150, 52, 22, 36, 4, "#dcecfa", ' stroke="#9cc6ea" stroke-width="2"') + q(152, 64, 18, 22, 2, "#9cc6ea"); },
    genjoo: function () { return chao() + g(76, 48, 1.120, 0, gravida("#7fc9b4")) + g(152, 104, 1, 0, p("M-16-12h32l-3 30h-26z", "#fff", ' stroke="' + LC + '" stroke-width="2.500"') + t("M16-6q11 0 8 10t-10 6", LC, 3.500) + t("M-6-20q-4-6 0-11M5-20q-4-6 0-11", LE, 2.500)) + g(150, 48, 1, 0, c(0, 0, 14, "#ffe27a") + c(0, 0, 10.500, "#fff3b8") + t("M0-9V9M-9 0H9M-6-6L6 6M6-6L-6 6", "#ffe27a", 1.800)); },
    gmover: function () { return chao("#cfe6cf") + c(160, 34, 15, "#ffd35c") + p("M14 122q-4-46 14-62q18 16 14 62z", "#8cc98f") + q(25, 100, 6, 26, 2, "#a8765a") + g(96, 46, 1.120, 0, gravida("#f08a7a")) + t("M136 76h20M140 90h22M136 104h14", LE, 3.500); },
    gmala: function () { return chao() + q(40, 62, 96, 74, 12, L) + q(40, 84, 96, 8, 0, LE) + t("M70 62V48q0-8 8-8h20q8 0 8 8v14", LE, 6) + cor(88, 112, 1.700, "#fff") + g(162, 106, 1, 6, p("M-14-16l8-6q6 6 12 0l8 6-5 10-4-2v22h-22v-22l-4 2z", "#ffd98a") + cor(-5, 2, .5)) + g(158, 58, 1, 0, q(-20, -10, 40, 22, 4, "#fff", ' stroke="' + LC + '" stroke-width="2"') + t("M-12-2h24M-12 5h15", LC, 2.500)) + estr(26, 40, 1.100); },
    gparto: function () { return chao() + q(18, 26, 74, 98, 6, "#fff", ' stroke="' + LC + '" stroke-width="2.500"') + p("M50 38h10v10h10v10H60v10H50V58H40V48h10z", "#d8485a") + q(42, 86, 26, 38, 3, LC) + q(26, 84, 11, 14, 2, "#9cc6ea") + q(73, 84, 11, 14, 2, "#9cc6ea") + g(142, 50, 1.080, 0, gravida()) + c(108, 34, 13, "#fff", ' stroke="' + LE + '" stroke-width="3"') + t("M108 27v7l5 3", LE, 3); },
    gmente: function () { return chao() + g(100, 48, 1.120, 0, gravida()) + cor(48, 52, 1.500) + cor(160, 40, 1.300) + cor(36, 92, 1) + cor(170, 86, 1.100); }
  };
  C.gamamentar = C.amamentacao;
  function cena(id) { return C[id] ? '<svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="160" fill="var(--il-bg)"/>' + C[id]() + '</svg>' : ""; }

  /* ---------- frutas da semana (100 x 100) ---------- */
  var V = "#6faa45", VE = "#4d7f2e", CB = "#8a5a35";
  function folha(x, y, r, s) { return g(x, y, s || 1, r, p("M0 0q8-12 22-8q-6 14-22 8z", V) + t("M2-1q8-6 15-6", VE, 1.200)); }
  function luz(x, y, a, b, r) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="#fff" opacity=".38" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')"/>'; }
  function coroa(x, y, s) { return g(x, y, s, 0, p("M0 0q-18-6-22-22q12 4 17 11q-3-14 5-24q8 10 5 24q5-7 17-11q-4 16-22 22z", V) + t("M0-4v-22M-4-4q-8-4-12-11M4-4q8-4 12-11", VE, 1.300)); }
  function pontos(l, r, f) { return l.map(function (a) { return c(a[0], a[1], r, f); }).join(""); }
  function banana(r, s, x, y) { return g(x, y, s, r, p("M-30-20q4 38 54 32q6 6-2 10q-54 14-62-38z", "#ffd84d") + p("M-30-20q4 38 54 32l2 3q-54 10-59-35z", "#fff", ' opacity=".35"') + p("M-40-16l1-9 9-1 1 7z", CB) + p("M24 12q7 5-1 10l-3-3z", CB)); }
  var F = {
    gergelim: function () { return p("M50 34q16 18 8 32q-8 8-16 0q-8-14 8-32z", "#eed9a8") + luz(47, 54, 3, 8, 8); },
    semente: function () { return p("M50 26q20 24 10 42q-10 12-20 0q-10-18 10-42z", "#8a4b2c") + luz(45, 54, 3, 10, 10); },
    ervilha: function () { return c(50, 52, 20, "#8cc152") + luz(43, 45, 6, 4, -35); },
    mirtilo: function () { return c(50, 54, 24, "#5367b5") + p("M50 34l4 6 7-1-3 7 4 6-8-1-4 6-4-6-8 1 4-6-3-7 7 1z", "#36468a") + luz(38, 52, 4, 8, 20); },
    framboesa: function () { var s = ""; [[38, 44], [50, 40], [62, 44], [33, 55], [44, 53], [56, 53], [67, 55], [38, 65], [50, 65], [62, 65], [44, 75], [56, 75]].forEach(function (a) { s += c(a[0], a[1], 7.600, "#e0476a") + c(a[0] - 2, a[1] - 2.500, 2, "#f7a3b6"); }); return s + p("M50 38q-14-2-18-10q12-2 18 4q6-6 18-4q-4 8-18 10z", V); },
    uva: function () { return e(50, 56, 21, 26, "#8a4fb5") + luz(42, 46, 5, 9, 15) + t("M50 31q0-10 6-14", CB, 4) + folha(55, 24, -8, .9); },
    morango: function () { return p("M50 86q-34-24-30-46q10-14 30-8q20-6 30 8q4 22-30 46z", "#e8434f") + pontos([[36, 46], [50, 44], [64, 46], [42, 58], [58, 58], [50, 70], [31, 55], [69, 55]], 1.700, "#ffe08a") + p("M50 34q-16 2-24-8q12-4 20 0q0-8 4-12q4 4 4 12q8-4 20 0q-8 10-24 8z", V); },
    figo: function () { return p("M50 20q6 14 20 24q18 16 4 34q-24 16-48 0q-14-18 4-34q14-10 20-24z", "#7b4a86") + t("M50 30q-14 22-14 46M50 30q14 22 14 46M50 30v50", "#9a6aa6", 2) + q(47, 14, 6, 10, 2, V); },
    limao: function () { return g(50, 54, 1, -20, e(0, 0, 32, 24, "#9ccc3c") + p("M-31-6q-9 2-9 6t9 6zM31-6q9 2 9 6t-9 6z", "#9ccc3c") + luz(-10, -9, 11, 5, -15)) + folha(56, 28, -10, 1); },
    pessego: function () { return c(50, 56, 31, "#ffae7a") + p("M50 26q-22 20-2 60q-34-2-29-34q4-22 31-26z", "#ff8f6b", ' opacity=".6"') + t("M50 27q-14 22-3 50", "#e87650", 2.500) + folha(50, 27, -14, 1.200); },
    laranja: function () { return c(50, 56, 31, "#ff9d2e") + pontos([[36, 60], [44, 72], [58, 74], [66, 60], [60, 46], [50, 60]], 1.300, "#e57f12") + luz(37, 43, 9, 5, -35) + folha(50, 27, -10, 1.200) + c(50, 27, 3, VE); },
    maca: function () { return p("M50 34q-26-14-32 14q-2 30 22 40q10-4 20 0q24-10 22-40q-6-28-32-14z", "#dc3b45") + luz(33, 48, 5, 11, 15) + t("M50 36q0-12 5-18", CB, 4) + folha(54, 24, -8, 1.100); },
    abacate: function () { return p("M50 12q14 4 18 24q18 20 10 38q-10 16-28 16t-28-16q-8-18 10-38q4-20 18-24z", "#4d7f2e") + p("M50 18q10 4 13 22q16 18 9 32q-8 12-22 12t-22-12q-7-14 9-32q3-18 13-22z", "#e3eda0") + c(50, 63, 14, "#9a5a34") + luz(45, 58, 4, 3, -30); },
    pera: function () { return p("M50 22q12 2 14 18q16 16 12 32q-8 18-26 18t-26-18q-4-16 12-32q2-16 14-18z", "#b9cf4a") + luz(37, 62, 5, 11, 12) + t("M50 23q0-8 4-13", CB, 4) + folha(53, 17, -4, 1); },
    manga: function () { return g(50, 56, 1, -24, p("M-34 4q0-28 32-28q38 2 36 26q-4 26-36 26q-30-2-32-24z", "#ffb52e") + p("M-34 4q0-28 32-28q16 0 26 8q-34-2-58 20z", "#f0634e", ' opacity=".75"') + luz(4, 8, 14, 5, -10)) + t("M68 30l6-8", CB, 4) + folha(70, 28, -30, 1); },
    cacau: function () { return g(50, 54, 1, 24, e(0, 0, 21, 37, "#b5562e") + t("M0-36V36M-10-32q-9 32 0 64M10-32q9 32 0 64", "#8e3d1d", 2.500) + luz(-14, -6, 2.500, 14, 0) + q(-3, -44, 6, 10, 2, CB)); },
    banana: function () { return banana(0, 1.050, 52, 48); },
    pepino: function () { return g(50, 52, 1, -32, q(-40, -13, 80, 26, 13, "#5c9a3c") + t("M-30-5h58M-30 4h58", "#86bd62", 2.500)) + p("M80 24l8-6", "none", ' stroke="' + VE + '" stroke-width="5" stroke-linecap="round"'); },
    papaia: function () { return g(50, 52, 1, 18, p("M0-40q14 6 20 34q6 40-20 42q-26-2-20-42q6-28 20-34z", "#f0a73c") + p("M0-32q9 6 14 30q4 30-14 32q-18-2-14-32q5-24 14-30z", "#ff7f4a") + p("M0-14q7 8 7 20t-7 16q-7-4-7-16t7-20z", "#8e3d1d") + pontos([[-2, -2], [3, 4], [-3, 9], [2, 14], [0, -8]], 2, K)); },
    toranja: function () { var s = ""; for (var i = 0; i < 8; i++) s += '<path d="M0-3l-8-20q8-5 16 0z" fill="#f26a5e" transform="rotate(' + i * 45 + ')"/>'; return c(50, 54, 34, "#ffb04d") + c(50, 54, 30, "#fff1dc") + g(50, 54, 1.080, 0, s); },
    milho: function () { var s = ""; for (var y = 0; y < 7; y++) for (var x = 0; x < 4; x++) s += q(-14 + x * 7, -34 + y * 8, 6, 7, 2.500, "#f7b92c"); return g(50, 52, 1, 20, e(0, -4, 17, 38, "#ffd84d") + s + p("M0 40q-30-10-24-46q18 14 24 46zM0 40q30-10 24-46q-18 14-24 46z", V)); },
    abobrinha: function () { return g(50, 52, 1, -36, p("M-38-10q38-8 70-6q12 2 12 16t-12 16q-32 2-70-6q-6-10 0-20z", "#4d8a3c") + t("M-34-4h66M-34 4h66", "#8fc27a", 2) + p("M-38-7l-10 1v12l10 1z", "#b5cf7a")); },
    uvas: function () { var s = ""; [[32, 40], [44, 38], [56, 38], [68, 40], [38, 50], [50, 50], [62, 50], [44, 61], [56, 61], [50, 72], [50, 82]].forEach(function (a) { s += c(a[0], a[1], 7.800, "#7a43a8") + c(a[0] - 2.500, a[1] - 2.500, 2, "#c6a3e6"); }); return t("M50 34V16", CB, 4) + folha(50, 24, -12, 1.400) + s; },
    melao: function () { return e(50, 56, 37, 30, "#f3d14e") + t("M50 26q-20 30 0 60M50 26q20 30 0 60M50 26q-42 26-20 54M50 26q42 26 20 54", "#e0b52c", 2) + luz(32, 44, 9, 5, -30) + t("M50 27q0-8 7-11", CB, 4.500); },
    berinjela: function () { return g(50, 52, 1, 30, p("M0-28q12 4 16 26q10 34-16 38q-26-4-16-38q4-22 16-26z", "#5a2f78") + luz(-8, 10, 3.500, 14, 6) + p("M0-22q-14-2-14-10q8 0 10-3v-8h8v8q2 3 10 3q0 8-14 10z", V)); },
    abobora: function () { return e(26, 60, 18, 24, "#e5792a") + e(74, 60, 18, 24, "#e5792a") + e(37, 59, 18, 27, "#f28c38") + e(63, 59, 18, 27, "#f28c38") + e(50, 59, 15, 28, "#ffa04d") + p("M46 34q0-10-4-15l9-3q5 8 5 18z", VE); },
    coco: function () { return c(50, 54, 34, "#7a4a2c") + t("M22 40q10 4 14 12M30 28q10 6 14 16M70 30q-8 8-8 18M78 44q-8 4-12 12M34 80q4-8 12-10M66 80q-2-8-8-12", "#5f3622", 2) + e(50, 58, 21, 18, "#fff") + e(50, 60, 16, 12, "#e9f3f8"); },
    bananas: function () { return banana(-26, .9, 50, 36) + banana(-6, .95, 51, 48) + banana(14, .95, 48, 60) + p("M10 28q6-12 20-14l2 12q-8 12-16 14z", CB); },
    abacaxi: function () { return coroa(50, 40, 1.050) + e(50, 65, 22, 29, "#f2b233") + t("M32 52l30 34M42 40l28 32M30 68l18 22M68 52L38 86M58 40L30 72M70 68L52 90", "#c98516", 2) + luz(39, 58, 3, 10, 10); },
    mamao: function () { return g(50, 54, 1, 24, p("M0-42q16 4 22 34q8 46-22 48q-30-2-22-48q6-30 22-34z", "#f5a23a") + p("M-22-6q6-32 22-36q6 2 10 8q-22 20-18 72q-24-6-14-44z", "#8fb74a", ' opacity=".6"') + luz(8, 6, 4, 16, 0)) + t("M66 18l5-7", CB, 5); },
    moranga: function () { return e(26, 58, 20, 22, "#c9652a") + e(74, 58, 20, 22, "#c9652a") + e(38, 58, 18, 25, "#dd7a35") + e(62, 58, 18, 25, "#dd7a35") + e(50, 58, 14, 26, "#ee9148") + p("M45 36q1-10-3-16h13q-3 8-1 16z", "#8a7a3c"); },
    cocoverde: function () { return p("M50 20q32 4 32 36q-2 30-32 34q-30-4-32-34q0-32 32-36z", "#7ab648") + p("M32 24h36l-4 10H36z", "#fff") + t("M54 30L64 6", "#d8485a", 4) + luz(30, 56, 4, 14, 6); },
    melancia: function () { return e(50, 56, 42, 31, "#4f9a4a") + '<g fill="none" stroke="#2f6b34" stroke-width="5" stroke-linecap="round"><path d="M50 26q-7 8 0 16t0 16 0 26M31 30q-8 8-2 16t-3 16 5 18M69 30q8 8 2 16t3 16-5 18"/></g>' + luz(30, 40, 8, 4, -30) + t("M50 26q0-8 8-10", CB, 4); },
    pescoco: function () { return g(50, 52, 1, 18, p("M-9-40q9-5 18 0q4 22 4 36q16 14 8 32q-21 16-42 0q-8-18 8-32q0-14 4-36z", "#e8a75a") + luz(-12, 16, 4, 11, 10) + q(-4, -48, 8, 9, 2, VE)); },
    jaca: function () { var s = ""; for (var y = 0; y < 7; y++) for (var x = 0; x < 6; x++) { var X = 26 + x * 9.500 + (y % 2) * 4, Y = 36 + y * 8.500; if (Math.pow((X - 50) / 27, 2) + Math.pow((Y - 60) / 31, 2) < 1) s += c(X, Y, 2.300, "#6f8a2c"); } return e(50, 60, 31, 35, "#a9bd4a") + s + t("M50 26V12", CB, 6) + folha(51, 20, -10, 1.100); },
    talhada: function () { return e(50, 40, 44, 12, "#4f9a4a") + p("M6 40q4 46 44 46t44-46z", "#4f9a4a") + p("M11 40q4 40 39 40t39-40z", "#eaf3cf") + p("M15 40q4 35 35 35t35-35z", "#ee5058") + e(50, 40, 35, 7, "#f26a70") + pontos([[34, 52], [50, 56], [66, 52], [42, 66], [58, 66]], 2.200, K); }
  };
  function fruta(id) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + (F[id] || F.maca)() + '</svg>'; }
  return { cena: cena, fruta: fruta, cenas: Object.keys(C), frutas: Object.keys(F), juntar: function (m) { for (var k in m) C[k] = m[k]; DES.cenas = Object.keys(C); },
    pecas: { g: g, p: p, t: t, c: c, e: e, q: q, cab: cab, sentado: sentado, mae: mae, chao: chao, estr: estr, cor: cor } };
})();
