/* BabyLi: conteúdo de Saúde, Cuidados e Álbum.
   Informações gerais baseadas na Caderneta da Criança (Ministério da Saúde) e na Sociedade Brasileira de Pediatria.
   Não substituem o pediatra. */

// Cada dose: [chave (ou lista de chaves), nome, detalhe, "posto" se só existe na rede pública].
// As chaves são compartilhadas entre os dois calendários: a hexavalente do particular vale pela pentavalente e pela VIP do posto.
// Posto (SUS): Instrução Normativa do Calendário Nacional de Vacinação 2026, Ministério da Saúde.
var VACINAS = [
  { m: 0, idade: "Ao nascer", doses: [["bcg", "BCG", "dose única"], ["hepb0", "Hepatite B", "nas primeiras 12 horas de vida"]] },
  { m: 2, idade: "2 meses", doses: [["penta1", "Pentavalente", "1ª dose"], ["vip1", "Poliomielite inativada (VIP)", "1ª dose"], ["pneumo1", "Pneumocócica 20-valente", "1ª dose"], ["rota1", "Rotavírus", "1ª dose"]] },
  { m: 3, idade: "3 meses", doses: [["menc1", "Meningocócica C", "1ª dose"]] },
  { m: 4, idade: "4 meses", doses: [["penta2", "Pentavalente", "2ª dose"], ["vip2", "Poliomielite inativada (VIP)", "2ª dose"], ["pneumo2", "Pneumocócica 10-valente", "2ª dose"], ["rota2", "Rotavírus", "2ª dose"]] },
  { m: 5, idade: "5 meses", doses: [["menc2", "Meningocócica C", "2ª dose"]] },
  { m: 6, idade: "6 meses", doses: [["penta3", "Pentavalente", "3ª dose"], ["vip3", "Poliomielite inativada (VIP)", "3ª dose"], ["covid1", "Covid-19", "1ª dose"], ["gripe1", "Influenza (gripe)", "1ª dose. Depois, uma por ano até os 5 anos"]] },
  { m: 7, idade: "7 meses", doses: [["covid2", "Covid-19", "2ª dose"], ["gripe2", "Influenza (gripe)", "2ª dose, 30 dias depois da primeira (só no primeiro ano em que toma)"]] },
  { m: 9, idade: "9 meses", doses: [["covid3", "Covid-19", "3ª dose"], ["fa1", "Febre amarela", "1ª dose"]] },
  { m: 12, idade: "12 meses", doses: [["scr1", "Tríplice viral (sarampo, caxumba e rubéola)", "1ª dose"], ["pneumor", "Pneumocócica 20-valente", "reforço"], ["menr", "Meningocócica ACWY", "reforço"]] },
  { m: 15, idade: "15 meses", doses: [["dtp1", "DTP (tríplice bacteriana)", "1º reforço"], ["vipr", "Poliomielite inativada (VIP)", "1º reforço"], ["hepa", "Hepatite A", "dose única"], ["scr2", "Tríplice viral (sarampo, caxumba e rubéola)", "2ª dose"], ["vari1", "Varicela (catapora)", "1ª dose"]] },
  { m: 48, idade: "4 anos", doses: [["dtp2", "DTP (tríplice bacteriana)", "2º reforço"], ["vip4", "Poliomielite inativada (VIP)", "2º reforço"], ["far", "Febre amarela", "reforço"], ["vari2", "Varicela (catapora)", "2ª dose"]] },
  { m: 108, idade: "9 anos", doses: [["hpv", "HPV", "dose única"]] }
];
// Particular: Calendário de Vacinação SBIm Criança 2026/2027 (revisão de 11/09/2026).
var VACINAS_PART = [
  { m: 0, idade: "Ao nascer", doses: [["bcg", "BCG", "dose única", "posto"], ["hepb0", "Hepatite B", "nas primeiras 12 horas de vida"], ["p_vsr", "Anticorpo contra o VSR (nirsevimabe ou clesrovimabe)", "protege contra bronquiolite, antes de 1 ano. Pergunte ao pediatra: depende da vacina da mãe na gravidez"]] },
  { m: 2, idade: "2 meses", doses: [[["penta1", "vip1"], "Hexavalente acelular", "1ª dose. Vale por pentavalente e pólio"], ["pneumo1", "Pneumocócica 20 ou 15-valente", "1ª dose"], ["rota1", "Rotavírus pentavalente", "1ª dose"]] },
  { m: 3, idade: "3 meses", doses: [["menc1", "Meningocócica ACWY", "1ª dose"], ["p_menb1", "Meningocócica B", "1ª dose"]] },
  { m: 4, idade: "4 meses", doses: [[["penta2", "vip2"], "Hexavalente ou pentavalente acelular", "2ª dose"], ["pneumo2", "Pneumocócica 20 ou 15-valente", "2ª dose"], ["rota2", "Rotavírus pentavalente", "2ª dose"]] },
  { m: 5, idade: "5 meses", doses: [["menc2", "Meningocócica ACWY", "2ª dose"], ["p_menb2", "Meningocócica B", "2ª dose"]] },
  { m: 6, idade: "6 meses", doses: [[["penta3", "vip3"], "Hexavalente acelular", "3ª dose"], ["p_pneumo3", "Pneumocócica 20 ou 15-valente", "3ª dose"], ["p_rota3", "Rotavírus pentavalente", "3ª dose"], ["gripe1", "Influenza (gripe)", "1ª dose. Depois, uma por ano"], ["covid1", "Covid-19", "1ª dose", "posto"]] },
  { m: 7, idade: "7 meses", doses: [["gripe2", "Influenza (gripe)", "2ª dose, 1 mês depois da primeira (só na primeira vez que toma)"], ["covid2", "Covid-19", "2ª dose", "posto"]] },
  { m: 9, idade: "9 meses", doses: [["fa1", "Febre amarela", "1ª dose"], ["covid3", "Covid-19", "3ª dose", "posto"]] },
  { m: 12, idade: "12 a 15 meses", doses: [["scr1", "Tríplice viral (sarampo, caxumba e rubéola)", "1ª dose, aos 12 meses"], ["vari1", "Varicela (catapora)", "1ª dose, aos 12 meses"], ["hepa", "Hepatite A", "1ª dose, aos 12 meses"], ["pneumor", "Pneumocócica 20 ou 15-valente", "reforço"], ["menr", "Meningocócica ACWY", "reforço"], ["p_menbr", "Meningocócica B", "reforço"]] },
  { m: 15, idade: "15 a 24 meses", doses: [[["dtp1", "vipr"], "Pentavalente acelular (com pólio e Hib)", "reforço, entre 15 e 18 meses"], ["scr2", "Tríplice viral ou tetraviral", "2ª dose"], ["vari2", "Varicela ou tetraviral", "2ª dose"], ["p_hepa2", "Hepatite A", "2ª dose, aos 18 meses"]] },
  { m: 48, idade: "4 a 6 anos", doses: [[["dtp2", "vip4"], "Tríplice bacteriana acelular com pólio", "reforço"], ["far", "Febre amarela", "2ª dose, aos 4 anos"], ["p_deng1", "Dengue (Qdenga)", "1ª dose, a partir de 4 anos"], ["p_deng2", "Dengue (Qdenga)", "2ª dose, 3 meses depois da primeira"]] },
  { m: 60, idade: "5 a 6 anos", doses: [["p_menr2", "Meningocócica ACWY", "2º reforço"]] },
  { m: 108, idade: "9 anos", doses: [["p_hpv1", "HPV 9-valente", "1ª dose"], ["p_hpv2", "HPV 9-valente", "2ª dose, 6 meses depois"], ["p_dtpa", "Tríplice bacteriana acelular do adulto (dTpa)", "reforço"]] }
];

// Consultas de rotina (puericultura) recomendadas pelo Ministério da Saúde
var CONSULTAS = [
  { k: "c0", m: 0, nome: "Primeira semana", txt: "Até 7 dias de vida: peso, amamentação, umbigo, icterícia e resultado dos testes." },
  { k: "c1", m: 1, nome: "1 mês", txt: "Ganho de peso, mamadas, sono e vacinas." },
  { k: "c2", m: 2, nome: "2 meses", txt: "Crescimento, desenvolvimento e primeira rodada de vacinas." },
  { k: "c4", m: 4, nome: "4 meses", txt: "Crescimento, sustento da cabeça, vacinas." },
  { k: "c6", m: 6, nome: "6 meses", txt: "Início da alimentação, vacinas, primeiros dentes." },
  { k: "c9", m: 9, nome: "9 meses", txt: "Alimentação em pedaços, desenvolvimento, febre amarela." },
  { k: "c12", m: 12, nome: "12 meses", txt: "Primeiro aniversário: crescimento, fala, primeiros passos, vacinas." },
  { k: "c18", m: 18, nome: "18 meses", txt: "Fala, marcha, comportamento e alimentação da família." },
  { k: "c24", m: 24, nome: "2 anos", txt: "Crescimento, fala, sono, telas e dentes." },
  { k: "c36", m: 36, nome: "3 anos", txt: "Consulta anual: visão, dentes, desenvolvimento." },
  { k: "c48", m: 48, nome: "4 anos", txt: "Consulta anual e vacinas dos 4 anos." },
  { k: "c60", m: 60, nome: "5 anos", txt: "Consulta anual: crescimento, visão, dentes e escola." },
  { k: "c72", m: 72, nome: "6 anos", txt: "Consulta anual: crescimento, alimentação e sono." },
  { k: "c84", m: 84, nome: "7 anos", txt: "Consulta anual: crescimento, visão, dentes e escola." },
  { k: "c96", m: 96, nome: "8 anos", txt: "Consulta anual: crescimento, alimentação e sono." }
];

// Marcos do desenvolvimento (Caderneta da Criança). Cada criança tem seu ritmo.
var MARCOS_DEV = [
  { m: 1, itens: ["Olha para o seu rosto", "Reage a sons altos", "Mexe braços e pernas"] },
  { m: 2, itens: ["Sorri quando você fala com ela", "Acompanha objetos com o olhar", "De bruços, levanta um pouco a cabeça"] },
  { m: 4, itens: ["Sustenta a cabeça", "Segura objetos", "Ri alto e faz sons"] },
  { m: 6, itens: ["Rola", "Senta com apoio", "Leva objetos à boca", "Vira para o lado de onde vem o som"] },
  { m: 9, itens: ["Senta sem apoio", "Engatinha ou se arrasta", "Fala sílabas como mamã e papá", "Estranha pessoas desconhecidas"] },
  { m: 12, itens: ["Fica em pé com apoio", "Dá passos segurando", "Fala as primeiras palavras", "Dá tchau e bate palmas"] },
  { m: 18, itens: ["Anda sozinha", "Fala algumas palavras", "Aponta o que quer", "Come com colher"] },
  { m: 24, itens: ["Corre e chuta bola", "Junta duas palavras", "Brinca de faz de conta", "Mostra partes do corpo"] },
  { m: 36, itens: ["Pula com os dois pés", "Sobe escada alternando os pés", "Fala frases", "Brinca com outras crianças"] },
  { m: 48, itens: ["Pula num pé só", "Desenha uma pessoa simples", "Conta histórias", "Veste-se com pouca ajuda"] }
];

// Guias. img: chave da foto gerada por IA (se existir); ic: ícone de reserva.
var GUIAS = {
  saude: [
    { id: "alerta", t: "Sinais de alerta", sub: "Quando ir ao pronto-socorro", ic: "i-alert", tom: "no",
      p: ["Febre em bebê com menos de 3 meses (37,8 °C ou mais).", "Respiração difícil, rápida, com chiado ou afundando as costelas.", "Muito mole, sonolenta demais ou difícil de acordar.", "Recusa mamar ou beber líquidos, ou vomita tudo.", "Sinais de desidratação: pouco xixi, boca seca, choro sem lágrimas, moleira funda.", "Convulsão, lábios roxos ou manchas roxas que não somem ao apertar a pele.", "Icterícia (pele amarela) que aumenta ou aparece nas pernas no recém-nascido."],
      alerta: "Em qualquer um desses sinais, procure atendimento na hora ou ligue 192 (SAMU)." },
    { id: "febre", t: "Febre", sub: "Como medir e o que fazer", ic: "i-temp", tom: "warn",
      p: ["Febre é 37,8 °C ou mais no termômetro de axila.", "Meça com termômetro digital na axila, por 1 a 2 minutos.", "Ofereça o peito ou líquidos com mais frequência e deixe a roupa leve.", "Não use álcool nem banho gelado na pele.", "Remédio para febre só com a dose que o pediatra indicou pelo peso dela.", "Anote a temperatura e o horário para contar na consulta."],
      alerta: "Menor de 3 meses com febre, febre por mais de 48 horas ou febre com algum sinal de alerta: procure atendimento." },
    { id: "engasgo", t: "Engasgo", sub: "Primeiros socorros", ic: "i-alert", tom: "no",
      p: ["Se ela tosse forte, chora ou fala, deixe tossir e não bata nas costas.", "Se não consegue tossir, chorar ou respirar, peça para alguém ligar 192.", "Bebê menor de 1 ano: deite-a de bruços no seu antebraço, com a cabeça mais baixa, e dê 5 tapas firmes entre as escápulas.", "Vire de barriga para cima e faça 5 compressões no centro do peito, logo abaixo da linha dos mamilos, com 2 dedos.", "Repita tapas e compressões até sair o objeto ou chegar ajuda.", "Acima de 1 ano: por trás, com o punho acima do umbigo, faça compressões para dentro e para cima (manobra de Heimlich).", "Se ela desmaiar, ligue 192 e comece a massagem cardíaca."],
      alerta: "Faça um curso de primeiros socorros para bebês: treinar faz toda a diferença." },
    { id: "dentes", t: "Dentes e escovação", sub: "Do primeiro dente aos 4 anos", ic: "i-tooth", tom: "ok",
      p: ["O primeiro dente costuma nascer por volta dos 6 meses, mas pode variar.", "Antes dos dentes, limpe a gengiva com gaze ou fralda úmida.", "Desde o primeiro dente, escove 2 vezes ao dia com creme dental com flúor (1.000 ppm ou mais).", "Quantidade de creme: um grão de arroz cru até 3 anos; um grão de ervilha depois.", "Leve ao dentista quando nascer o primeiro dente ou até 1 ano.", "Não deixe dormir com mamadeira de leite ou suco: causa cárie."] },
    { id: "testes", t: "Testes do recém-nascido", sub: "Pezinho, orelhinha e outros", ic: "i-baby", tom: "ok",
      p: ["Teste do pezinho: do 3º ao 5º dia de vida, no posto ou na maternidade.", "Teste da orelhinha: de preferência na maternidade, até 1 mês.", "Teste do olhinho (reflexo vermelho): na maternidade e nas consultas.", "Teste do coraçãozinho (oximetria): entre 24 e 48 horas de vida.", "Teste da linguinha: na maternidade.", "Guarde os resultados na Caderneta da Criança."] },
    { id: "diarreia", t: "Diarreia e vômito", sub: "Evitar a desidratação", ic: "i-drop", tom: "warn",
      p: ["Continue amamentando, com mais frequência.", "Ofereça soro de reidratação oral do posto, em pequenos goles e com frequência.", "Depois de 6 meses, mantenha a alimentação normal em porções menores.", "Não use refrigerante, chá nem suco de caixinha para hidratar.", "Lave bem as mãos e os utensílios."],
      alerta: "Sangue no cocô, vômitos repetidos, sinais de desidratação ou febre alta: procure atendimento." },
    { id: "resfriado", t: "Gripes e resfriados", sub: "Nariz entupido e tosse", ic: "i-drop", tom: "ok",
      p: ["Lave o nariz com soro fisiológico várias vezes ao dia.", "Ofereça o peito e líquidos com mais frequência.", "Não dê mel antes de 1 ano (risco de botulismo).", "Xarope e descongestionante só com orientação do pediatra.", "Vacina da gripe todo ano a partir dos 6 meses."],
      alerta: "Respiração rápida, chiado, febre persistente ou piora depois de melhorar: procure o pediatra." },
    { id: "alergia", t: "Alergia alimentar", sub: "Como perceber", ic: "i-alert", tom: "warn",
      p: ["Ofereça um alimento novo de cada vez, de preferência em casa e de dia.", "Sinais leves: manchas vermelhas na boca ou no corpo, coceira, vômito ou diarreia.", "Os alimentos que mais causam alergia: leite de vaca, ovo, amendoim, castanhas, trigo, soja, peixe e frutos do mar.", "Não precisa adiar esses alimentos: ofereça desde os 6 meses, um por vez.", "Anote no app (Notas → Reação ou alergia) e conte ao pediatra."],
      alerta: "Inchaço no rosto ou na boca, falta de ar ou chiado logo após comer: é emergência, ligue 192." },
    { id: "mae", t: "Saúde da mãe", sub: "Baby blues e depressão pós-parto", ic: "i-heart", tom: "ok",
      p: ["Choro fácil e cansaço nas primeiras 2 semanas são comuns (baby blues).", "Se a tristeza durar mais de 2 semanas, ou houver desânimo e falta de vontade de cuidar de si ou do bebê, procure ajuda.", "Durma quando o bebê dormir e aceite ajuda da família.", "Coma bem e beba bastante água, principalmente amamentando.", "Você também tem direito a consulta no pós-parto."],
      alerta: "Pensamentos de se machucar ou machucar o bebê: procure ajuda agora. CVV: ligue 188 (24 horas, gratuito)." }
  ],
  cuidados: [
    { id: "sono", t: "Sono seguro", sub: "Como e quanto dormir", ic: "i-moon", tom: "ok",
      p: ["Sempre de barriga para cima, no berço, em colchão firme.", "Berço sem travesseiro, protetor, cobertor solto nem bichinhos.", "No mesmo quarto dos pais, em berço próprio, pelo menos até 6 meses.", "Não durma com o bebê no sofá ou na poltrona.", "Ambiente sem fumaça de cigarro.", "Horas de sono por dia (somando cochilos): recém-nascido 14 a 17 h; 4 a 12 meses 12 a 16 h; 1 a 2 anos 11 a 14 h; 3 a 5 anos 10 a 13 h."] },
    { id: "amamentacao", t: "Amamentação", sub: "Pega, livre demanda e duração", ic: "i-milk", tom: "ok",
      p: ["Leite materno exclusivo até 6 meses: sem água, chá ou suco.", "Livre demanda: ofereça sempre que ela quiser.", "Pega correta: boca bem aberta, lábios virados para fora, queixo encostado no peito e mais aréola na boca.", "Se doer ou rachar, procure o banco de leite ou o posto para ajustar a pega.", "Continue amamentando até 2 anos ou mais junto com a comida.", "Leite materno pode ser guardado: 12 horas na geladeira e 15 dias no congelador."] },
    { id: "banho", t: "Banho", sub: "Seguro e tranquilo", ic: "i-drop", tom: "ok",
      p: ["Água morna, entre 36 e 37 °C: teste com o cotovelo ou um termômetro.", "Separe tudo antes: toalha, fralda e roupa.", "Nunca deixe o bebê sozinho na banheira, nem por um segundo.", "Lave do rosto para baixo e deixe as dobrinhas por último.", "Seque bem as dobras, atrás das orelhas e entre os dedos.", "Banho rápido, de 5 a 10 minutos, para não ressecar a pele."] },
    { id: "umbigo", t: "Coto umbilical", sub: "Primeiras semanas", ic: "i-baby", tom: "ok",
      p: ["Limpe o coto em toda troca de fralda com álcool 70% e cotonete.", "Deixe a fralda dobrada abaixo do umbigo para arejar.", "Ele cai sozinho entre 7 e 15 dias: não puxe.", "Não use faixas, moedas nem pomadas caseiras."],
      alerta: "Vermelhidão em volta, pus, mau cheiro ou sangramento: leve ao pediatra." },
    { id: "fraldas", t: "Fraldas e assaduras", sub: "Troca e cuidado da pele", ic: "i-baby", tom: "ok",
      p: ["Troque a fralda sempre que estiver suja ou molhada.", "Limpe com água morna e algodão, da frente para trás.", "Deixe a pele secar e, se puder, um pouco sem fralda.", "Use pomada de barreira (com óxido de zinco) se a pele estiver vermelha.", "Lenço umedecido com perfume pode irritar: prefira água."],
      alerta: "Assadura com bolhas, feridas ou que não melhora em 3 dias: procure o pediatra." },
    { id: "colica", t: "Cólicas e choro", sub: "Como acalmar", ic: "i-heart", tom: "ok",
      p: ["Cólica é comum entre 2 semanas e 4 meses, principalmente no fim da tarde.", "Coloque para arrotar depois de mamar.", "Colo, contato pele a pele, balanço suave e ruído branco ajudam.", "Massagem na barriga em círculos e compressa morna.", "Nunca sacuda o bebê. Se estiver no limite, coloque-a no berço e respire."],
      alerta: "Choro diferente, muito forte e sem parar, com febre ou vômitos: procure atendimento." },
    { id: "casa", t: "Segurança em casa", sub: "Quedas, afogamento e mais", ic: "i-home", tom: "warn",
      p: ["Nunca deixe o bebê sozinho no trocador, na cama ou no sofá.", "Afogamento acontece em segundos e em pouca água: balde, banheira e piscina sempre vigiados.", "Protetores nas tomadas e grade nas escadas e janelas.", "Produtos de limpeza e remédios no alto e trancados.", "Objetos pequenos, moedas, baterias e ímãs longe do alcance.", "Cabos de panela virados para dentro do fogão."] },
    { id: "carro", t: "Segurança no carro", sub: "Cadeirinha certa para cada idade", ic: "i-car", tom: "warn",
      p: ["Bebê conforto, de costas para o movimento, desde a saída da maternidade.", "Cadeirinha para a fase de 1 a 4 anos, presa no banco de trás.", "Assento de elevação dos 4 aos 7 anos e meio.", "Siga o peso e a altura indicados no manual de cada cadeirinha.", "Nunca no colo, nem em viagens curtas."] },
    { id: "sol", t: "Sol e calor", sub: "Proteção da pele", ic: "i-sun", tom: "ok",
      p: ["Antes de 6 meses: nada de exposição direta. Use sombra, chapéu e roupa leve.", "Depois de 6 meses: protetor solar infantil, roupa e chapéu.", "Evite sol entre 10 e 16 horas.", "No calor, ofereça o peito com mais frequência (e água depois dos 6 meses).", "Nunca deixe a criança dentro do carro, nem por pouco tempo."] },
    { id: "telas", t: "Telas", sub: "Celular, TV e tablet", ic: "i-screen", tom: "warn",
      p: ["Nenhuma tela antes de 2 anos (Sociedade Brasileira de Pediatria).", "De 2 a 5 anos: no máximo 1 hora por dia, com um adulto junto.", "Sem telas durante as refeições e 1 a 2 horas antes de dormir.", "Troque por brincar, ler e conversar: é assim que ela aprende a falar."] },
    { id: "brincar", t: "Brincar e estimular", sub: "Do nascimento aos 4 anos", ic: "i-heart", tom: "ok",
      p: ["Converse, cante e leia para ela desde o nascimento.", "Coloque de bruços, acordada e com você perto, alguns minutos por dia: fortalece pescoço e costas.", "Ofereça brinquedos seguros e coloridos, maiores que a boca dela.", "Depois de 1 ano: blocos, bola, massinha, livros de figuras e brincar ao ar livre.", "Deixe ajudar em tarefas simples: guardar brinquedos, lavar frutas."] },
    { id: "desfralde", t: "Desfralde", sub: "Quando e como", ic: "i-baby", tom: "ok",
      p: ["Costuma acontecer entre 2 e 3 anos, mas cada criança tem seu tempo.", "Sinais de que está pronta: fica seca por 2 horas, avisa quando faz e se incomoda com a fralda suja.", "Use penico ou redutor de assento com apoio para os pés.", "Elogie as tentativas e não brigue pelos escapes.", "À noite, o desfralde costuma vir depois."] },
    { id: "higiene", t: "Unhas, nariz e orelhas", sub: "Higiene do dia a dia", ic: "i-drop", tom: "ok",
      p: ["Corte as unhas com tesourinha de ponta redonda, com ela dormindo ou calma.", "Nariz: soro fisiológico e, se precisar, aspirador nasal.", "Orelhas: limpe só a parte de fora com a toalha. Não use cotonete dentro.", "Lave as mãos antes de pegar o bebê e antes de preparar a comida."] }
  ]
};

// Primeiras vezes do álbum
var PRIMEIRAS = ["Primeira mamada", "Primeiro banho", "Primeiro passeio", "Primeiro sorriso", "Primeira gargalhada", "Rolou pela primeira vez", "Sentou sozinha", "Primeiro dente", "Primeira papinha", "Engatinhou", "Ficou em pé", "Primeiros passos", "Primeira palavra", "Primeiro corte de cabelo", "Primeira viagem", "Primeiro aniversário", "Primeiro dia na escola", "Tirou a fralda", "Primeiro desenho", "Andou de bicicleta"];
