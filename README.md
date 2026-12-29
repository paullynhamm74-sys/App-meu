# Meu Prato da Semana

Planner pessoal de alimentação saudável para quem está amamentando e quer emagrecer com segurança.

Abra o `index.html` no navegador do celular (ou publique com GitHub Pages) e use:

- **Cardápio**: 7 dias, 6 refeições por dia com horário e quantidade em medidas caseiras (~1.900 kcal/dia). Mostra a próxima refeição e deixa marcar o que já comeu.
- **Fome!**: lanches rápidos de até 200 kcal, com sorteio para quando não quiser pensar.
- **Nutri**: agente de calorias em formato de chat. Recebe foto, texto ou voz, calcula as calorias, vê o plano do dia, registra o que você comeu e passa exercício calculado pelo seu peso (usa o Claude quando aberto pelo link do Claude).
- **Água**: meta de 3 litros (12 copos de 250 ml), horários e contador.
- **Compras**: lista da semana e passo a passo do preparo de domingo.
- **Meu plano**: avaliação (70 kg, 1,50 m, IMC 31,1), cálculo de calorias, metas de peso, registro semanal do peso e dicas para não passar fome.

Sem chia, quiabo, carne vermelha ou café. As marcações ficam salvas só no aparelho.

> Plano geral. Mostre para sua nutricionista ou médica.

## Meus Treinos (`treinos.html`)

Treinos em casa para emagrecer e definir, sem equipamento. Abre pelo botão **Treino de hoje** na tela Hoje ou em **Mais → Meus Treinos**.

- **19 exercícios com bonequinho animado** mostrando o movimento, mais as imagens de começo e movimento, passo a passo, dica, erro comum e versão mais fácil.
- **4 treinos**: Queima Total (cardio + pernas), Bumbum e Pernas, Barriga e Braços (abdômen seguro depois da gravidez, sem abdominal tradicional) e Caminhada com intervalos.
- **Aba Semana**: escolha o dia (Seg a Dom) e veja todos os exercícios daquele dia com o bonequinho, na ordem e com o tempo de cada um, e comece dali. As bolinhas da semana na tela Hoje abrem o dia direto.
- **Semana pronta**: Seg Queima Total, Ter Bumbum e Pernas, Qua Caminhada, Qui Barriga e Braços, Sex Queima Total, Sáb Bumbum e Pernas, Dom descanso.
- **3 níveis** que sobem sozinhos (semanas 1–2, 3–6, 7+): 30/30s × 2 voltas, 40/20s × 3, 45/15s × 4.
- **Treino guiado**: cronômetro, bonequinho do exercício, bipe, vibração e voz em português avisando a troca; tela fica acesa.
- **Meta 71 → 58 kg até 31 de março**: conta quanto precisa perder por semana e quanto vem do cardápio, dos treinos e dos passos. Peso compartilhado com o Meu Prato.
- **Progresso**: gráfico do peso com a linha da meta, treinos feitos, minutos e calorias (estimadas pelo seu peso).

## Pode ou Não Pode (`calorias.html`)

Agente separado e simples: tire foto do que vai comer e ele mostra só as calorias e um semáforo:

- **Bom**: pode comer (comida saudável dentro do limite: refeição até ~550 kcal, lanche até ~250, bebida até ~150).
- **Médio**: com moderação.
- **Ruim**: não pode (passa 40% do limite, ou besteira acima de 200 kcal), com uma troca mais leve.

Guarda as fotos do dia com o total de calorias.

## Instalar no celular (app)

O app é um PWA: instala pelo navegador, ganha ícone na tela inicial, abre em tela cheia e o cardápio funciona sem internet.

1. Ative o GitHub Pages uma vez: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `claude/healthy-meal-planner-nursing-uopqym` / `(root)` → Save**.
2. Abra no celular: `https://paullynhamm74-sys.github.io/App-meu/`
3. **Android (Chrome):** toque em **Instalar** no aviso, ou menu ⋮ → **Instalar app**.
   **iPhone (Safari):** botão **Compartilhar** → **Adicionar à Tela de Início**.

A Nutri e o Pode ou Não Pode usam o Claude: no app instalado, os botões abrem essas telas no Claude (precisa de internet e estar logada).

## Lembretes (refeições e água)

Botão **Lembretes** no topo do app:

- **Calendário do celular** (`lembretes.ics`, `lembretes-refeicoes.ics`, `lembretes-agua.ics`): avisa mesmo com o app fechado. 42 lembretes semanais de refeição (cada um com o cardápio daquele dia) + 11 lembretes diários de água.
- **Avisos do app**: notificações na hora certa enquanto o app está aberto ou minimizado.

Para regerar os `.ics` depois de mudar o cardápio, rode `window.__buildICS({meals: true, water: true})` no console do app.

## Foto direto no app instalado (chave da API)

Fora do Claude, a Nutri e o Pode ou Não Pode podem usar o Claude direto pela API (`ai.js` + SDK oficial empacotado em `vendor/anthropic-sdk.js`, `@anthropic-ai/sdk@1.6.0`). A usuária cola a própria chave (console.anthropic.com → API Keys), que fica salva só no celular. Modelo `claude-opus-5-5`, esforço `low`, com fallback automático do servidor em caso de recusa.

## Horários pela hora que acordou

No Cardápio, o cartão **"Que horas você acordou hoje?"** (botão **Acordei agora** ou hora manual) move todos os horários do dia (6 refeições e 11 copos de água) a partir da hora que ela acordou, mantendo os mesmos intervalos do plano (base 06:30). Se o dia ficar curto até a hora de dormir (padrão 22:30, ajustável em Lembretes → Meu horário), os intervalos encolhem até 40%, sem perder nenhuma refeição nem copo. Os avisos do app seguem esses horários; o botão "Pôr os horários de hoje no calendário" baixa um `.ics` só do dia.

## Organização das telas

Barra de baixo com 5 abas: **Hoje** (acordei, próxima refeição, progresso do dia em anéis, +1 copo e atalhos), **Cardápio** (semana), **Foto** (Nutri, botão central), **Água** e **Mais** (Lanches de fome, Compras e preparo, Meu plano e peso, Lembretes, Dicas — cada uma com "Voltar"). Endereços diretos: `#hoje`, `#cardapio`, `#nutri`, `#agua`, `#mais`, `#fome`, `#compras`, `#plano`, `#dicas`, `#lembretes`.

## Receitas

19 receitas do cardápio (dados em `RECEITAS` dentro do `index.html`): tela **Mais → Receitas da semana** com filtro por dia, cartões "Receitas de hoje" na tela Hoje, botão **Ver receita** em cada refeição do Cardápio, e tela da receita com tempo, porções, kcal por porção, ingredientes para marcar, passo a passo e dica.

## Meu treino (avaliação por foto)

**Mais → Meu treino**: perguntas rápidas (tempo de pós-parto, tipo de parto, liberação médica, minutos por dia, queixas) e até 2 fotos opcionais do corpo. O Claude monta um plano de 7 dias seguro para pós-parto e amamentação (regras para menos de 6 semanas, cesárea, diástase, escape de xixi, dor no joelho e nas costas), olhando só postura e alinhamento, sem comentar aparência. As fotos não são salvas; só o plano fica no aparelho. A tela Hoje mostra o "Treino de hoje" com os exercícios marcados.

## BabyLi Papinha (`babyli/`)

App do bebê, do nascimento aos 5 anos: alimentação, saúde, cuidados e álbum. Abra `babyli/index.html` (no GitHub Pages: `https://paullynhamm74-sys.github.io/App-meu/babyli/`) e instale na tela inicial como o Meu Prato.

- **Imagens**: cada receita tem uma ilustração desenhada pelo app (`babyli/ilustra.js`), mostrando o prato na textura da idade (amassado, palitos, cubinhos, pedaços). Dá para trocar pela sua própria foto, que fica salva só no celular. Em cada receita, **Criar a imagem no ChatGPT** gera um pedido pronto (com nome, ingredientes e textura da idade) para copiar e colar no ChatGPT; depois é só salvar a imagem e usar em **Usar minha foto**. Para bebês (6 a 12 meses) há o guia ilustrado **Como cortar** com 16 alimentos e o tamanho certo em cada fase, na aba Fases, na tela de parabéns e dentro de cada receita de bebê.
- **Abertura** (`babyli/abertura.js`): a personagem engatinha, senta, dá risada e o nome aparece com música e estrelas. Botão de som salvo no celular. Risada: "Baby Giggle", de iccleste (freesound 260825, CC0); música do nome gerada por `babyli/tools/gerar_magia.py`.
- **Navegação**: Início, Alimentação (Cardápio, Receitas, Pode ou não?, Como servir, Notas), Saúde, Cuidados e Álbum.
- **Saúde** (`babyli/saude.js`): sinais de alerta, febre, engasgo, dentes, testes do recém-nascido, diarreia, resfriado, alergia alimentar e saúde da mãe; vacinas no posto (Calendário Nacional 2026) ou particular (SBIm 2026/27), com data e onde tomou; pediatra (dia, hora, médico, atendimento SUS, particular ou convênio, retorno e calendário do celular); consultas de rotina; crescimento (peso e altura com gráfico); marcos do desenvolvimento.
- **Cuidados**: sono seguro, amamentação, banho, coto umbilical, fraldas, cólicas, segurança em casa e no carro, sol, telas, brincar, desfralde e higiene.
- **Álbum da família** (`babyli/albumfamilia.js`): fotos do bebê com a mamãe, o papai, os avós e outras pessoas, com quem aparece, data e lembrança; filtro por pessoa, foto grande e opção de guardar também no álbum dos irmãos.
- **Álbum**: foto, peso e anotação de cada mês do nascimento aos 8 anos (97 meses), evolução com antes e depois, primeiras vezes (e momentos próprios), página do nascimento e cópia de segurança. As fotos ficam no próprio celular (IndexedDB).
- **Fotos por IA**: `babyli/tools/gerar_imagens.py` gera com a API de imagens da OpenAI as fotos dos guias de saúde e cuidados e das receitas de papinha (6 a 11 meses), salva em `babyli/img/` e atualiza `babyli/imagens.js`. Sem foto, o app mostra os desenhos.
- **Contador e parabéns**: com a data de nascimento, conta cada dia da introdução alimentar desde os 6 meses (ou os dias que faltam), mostra quanto falta para o próximo mês e uma trilha de conquistas (6 a 11 meses, 1 ano, 1 ano e meio, 2 a 6 anos). A cada conquista abre uma tela de parabéns com confete, como ela come agora, alimentos e receitas novas liberadas.
- **Amassado, picado ou inteiro?** (aba Fases): escolha o mês e veja como servir 16 alimentos (banana, frutas, maçã, uva, legumes, folhas, batata, arroz, feijão, carne, frango, peixe, ovo, macarrão, pão, pipoca e castanhas), com o que mudou marcado como novo.
- **Início**: fase atual da bebê (textura, refeições, quantidade, leite, água), o que muda agora, rotina de exemplo e regras de ouro (sal, açúcar, mel, leite de vaca, suco, ultraprocessados).
- **Semana**: cardápio de segunda a domingo montado para a idade da bebê (lanches, almoço, jantar e, depois de 1 ano, café da manhã e bebida do dia). Cada refeição abre o passo a passo; dá para trocar uma refeição, montar outra semana e ver a lista de compras. Modo **Tabela da semana** com caixinhas para marcar cada refeição cumprida (as marcações recomeçam toda segunda-feira).
- **Família** (`babyli/familia.js`): na primeira abertura, escolha entre "Estou grávida" e "Meu bebê já nasceu". Vários filhos e gravidezes, cada um com os seus dados separados, e textos no masculino ou no feminino.
- **Gravidez** (`babyli/gravidez.js`): semanas, tamanho em frutas, pré-natal, exames, vacinas, pressão e peso, mala da maternidade e álbum da barriga. O botão "Nasceu!" transforma a gravidez em bebê. Fonte: Caderneta Brasileira da Gestante.
- **Sonecas** (`babyli/sono.js`): anote a hora em que acordou e dormiu e veja a próxima soneca até a hora de dormir.
- **Brinquedos** (`babyli/brinquedos.js`): o que pode e o que não pode por idade, do nascimento aos 8 anos, em Cuidados. Fonte: guia "Segurança na escolha de brinquedos", da Sociedade Brasileira de Pediatria (dezembro de 2026). Fotos do Wikimedia Commons com licença livre (`babyli/img/brinq/`); o que tinha marca, embalagem ou arte de outra pessoa virou desenho por código (`babyli/brinqdesenhos.js`); autor e licença de cada uma em `babyli/brinqfotos.js` e no app, em "De quem são as fotos". Os que não têm foto livre boa usam desenhos do app (`babyli/brinqdesenhos.js`).
- **Pode ou não pode na gravidez** (`babyli/gravidapode.js`): comer e beber, tarefas e exercícios, com busca. Fontes: Caderneta Brasileira da Gestante, NHS e ACOG.
- **Ultrassom e fotos da gravidez** (`babyli/ultrassom.js`): quais ultrassons e quando, imagens guardadas com data, semanas, peso e o que o médico falou (Saúde, no perfil de grávida); no Álbum, a aba Gravidez guarda barriga, ultrassom, chá e ensaio, também para quem já teve o bebê. Fontes: Caderneta da Gestante, NHS e ACOG.
- **Enxoval** (`babyli/enxoval.js`): lista para marcar, itens próprios, envio do que falta para a família e o que não precisa comprar. As quantidades são sugestão prática.
- **Desenhos** (`babyli/desenhos.js`): cenas dos cuidados e frutas em SVG.
- **Imagens das receitas** (`babyli/pratos.js`): o nome da receita escolhe o tipo de prato (sopa, lasanha, hambúrguer, picolé…) e os alimentos entram com a cor e o corte seguros para a idade. Se algo falhar, usa o desenho antigo de `ilustra.js`.
- **Desenhos das pastas** (`babyli/pastas.js`): uma figura para cada parte do app e para cada guia de saúde, no mesmo traço.
- **Vídeo de palitinho** (`babyli/video.js`): lê o modo de preparo de cada receita, transforma os verbos em cenas e desenha a animação na hora (canvas). Receita nova já ganha vídeo sozinha. Também aparece em cada passo do passo a passo. A música do vídeo é uma melodia própria tocada pelo Web Audio, com botão de ligar e desligar.
- **Passo a passo**: dentro de cada receita, modo de cozinhar com um passo por tela, letra grande e a tela acesa.
- **Livro de receitas**: 650 receitas com ingredientes, passo a passo e dica, **50 em cada fase**: 6, 7, 8, 9, 10 e 11 meses, depois 1 a 2 anos, 2 a 3 anos, 3 a 4, 4 a 5, 5 a 6, 6 a 7 e 7 a 8 anos (as de 4 a 8 anos ficam em `babyli/tools/receitas_5a8.txt`). Dentro de cada fase, organizadas por tipo (almoço e jantar, café da manhã, lanche, fruta, bebida e sobremesa), com busca por ingrediente em todas as fases e favoritas. As receitas novas ficam em `babyli/receitas.js`, gerado por `babyli/tools/gerar_receitas.py` (que também confere as regras: sem sal até 1 ano, sem açúcar e mel até 2, sem bebidas além de leite e água antes de 1 ano, pipoca e castanhas inteiras só depois de 4 e 5 anos).
- **Pode?**: 89 alimentos e bebidas com semáforo para a idade escolhida (Pode / Com cuidado / Ainda não ou evitar), como oferecer, aviso de risco de engasgo e "já provou".
- **Fases**: guia completo de cada fase.
- **Notas**: blocos de anotações (Não gostou, Gostou, Reação ou alergia, Observação) com data, para editar e apagar. O que ela não gostou aparece como aviso no cardápio, nas receitas e no Pode?. Também guarda as receitas favoritas e os alimentos já provados.

Nome e data de nascimento ficam salvos só no aparelho; com a data, a fase muda sozinha a cada mês. Baseado no Guia Alimentar para Crianças Brasileiras Menores de 2 Anos (Ministério da Saúde) e na SBP. Confirme sempre com o pediatra.
