---
name: lords-brand
description: Identidade visual, tom de voz e regras de design da marca "The Lords Academy" (plataforma de simulados, resumos e PBQs para certificações de TI). Use SEMPRE que criar, revisar ou redesenhar qualquer página, componente, e-mail, peça visual ou texto de interface desta marca, incluindo Home, página de certificação, página de preços e telas do app do aluno. Aplique antes das skills genéricas de design (frontend-design, impeccable, ui-ux-pro-max, better-*): esta skill define o QUÊ (marca) e diz qual skill genérica cuida do COMO em cada tipo de tarefa.
---

# The Lords Academy: guia de marca

Fonte da verdade visual: o projeto Next.js em `C:\dev\lords-academy` (desde 15/11/2026; textos em `lib/content.ts`, tokens em `app/globals.css`). O HTML `the-lords-academy-home-v2.html` virou referência. Cópia congelada do estado aprovado antes da troca de stack: `variantes-salvas/variante-1/`. Se este guia e o arquivo de trabalho divergirem, o arquivo vence e este guia deve ser corrigido na mesma tarefa.

Atualizado em 15/11/2026. Mudanças grandes desde a versão anterior: paleta escura em ciano (a paleta "latão e petróleo sobre papel claro" foi descartada), fundo do hero com o código da prova, bordas com rótulo, faixas inclinadas e a seção de roteamento no fim.

## Roteamento: qual skill cuida de quê

**Portão de skills (17/11/2026, pedido do usuário):** antes de executar qualquer tarefa que toque o site, avaliar e escolher as skills pelo [catálogo](catalogo-skills.md), que traz o procedimento, a tabela por tipo de tarefa e a avaliação de cada uma das skills instaladas. O gancho `.claude/hooks/skill-gate.py` lembra o portão a cada mensagem e bloqueia gravar arquivo do site sem `lords-brand` (desde o último resumo) e sem a skill responsável invocada no turno. A tabela abaixo é o resumo; em divergência, vale o catálogo.

Esta skill vem sempre primeiro. Depois, invoque de fato (ferramenta Skill) a responsável pelo tipo de tarefa. Tarefa mista passa pelas duas. Ao terminar, diga ao usuário qual skill usou.

| Tarefa | Responsável | Apoio |
|---|---|---|
| Seção ou página nova, direção visual, "está genérico" | `frontend-design` | `impeccable` |
| Cor, paleta, contraste, cor nova (ex.: cor de campanha) | `better-colors` | `ui-ux-pro-max` |
| Tamanho de letra, escala, espaçamento de texto, quebra de linha | `better-typography` | `ui-ux-pro-max` |
| Espaçamento, agrupamento, responsivo, celular | `better-layout` | |
| Textos de interface, PT-BR e EN-US | `better-writing` | |
| Polimento de componente, detalhe invisível | `emil-design-eng` | `impeccable` |
| Criar animação ou transição nova | `animate` | `animation-vocabulary` |
| Vários elementos animando juntos (hero, lista, troca de painel) | `choreograph` | `animate` |
| Animação travando, propriedade certa, `will-change` | `animation-performance` | |
| "O que poderia animar aqui?" | `find-animation-opportunities` | |
| Auditar e planejar o movimento da página toda | `improve-animations` | `review-animations` |
| Tirar animação, "tem movimento demais" | `remove-animations` | |
| Referências de sites, benchmark, "parece IA" | `design-taste-frontend` | `learn-taste` |
| Estressar componente com dados ruins | `break-ui` | |
| Protótipo rápido de uma ideia | `prototype` | |
| Componentes shadcn/ui, Tailwind, tema (quando a stack React existir) | `shadcn` | `ui-styling` |
| Site em React + Tailwind + shadcn do zero | `frontend-design-ultimate` | `frontend-design` |
| Verificação visual (1440, 768, 375 px) ao fechar seção | Playwright MCP | `web-design-guidelines` |
| Teclado, foco, leitor de tela, reduzir movimento | `better-accessibility` | |
| Revisão antes de fechar uma seção ou salvar variante | `web-design-guidelines` | `impeccable` (audit), `review-animations` |
| Fluxos (compra, Área do Assinante) | `excalidraw-diagram` | |

Se `impeccable`, `ui-ux-pro-max`, `emil-design-eng` ou `design-taste-frontend` sugerirem paleta, fonte, foto de banco ou estilo que contradiga este guia, a sugestão é ignorada. Em especial: a `design-taste-frontend` pede fotografias reais e shaders; esta marca não usa foto de pessoas e o fundo é o código da prova. E os componentes shadcn/ui vêm com visual neutro: só entram com o tema desta marca aplicado (tokens acima), nunca com o padrão deles. As `better-*` são passadas de checagem: o que elas apontarem como falha se corrige.

## Conceito

Preparação séria para certificações internacionais de segurança e TI, vendida por pacote dentro de cada certificação. A estética é de **centro de operações em sala de prova**: fundo quase preto azulado, ciano como único acento vivo, rótulos monoespaçados como num formulário de exame, e o **código da prova** (SY0-701, CS0-004...) como elemento gráfico gigante. Transmite rigor e foco, não "curso de internet".

Ideias-assinatura:
1. **O código da prova em letras gigantes de contorno** no fundo do hero. Na Home ele passa por todas as certificações em ciclo. Na página de cada certificação fica fixo (`--cert-code`, `?cert=CODIGO`). Nunca deixar um código fixo na Home nem inventar códigos: os confirmados estão em `saas_lords_design_direction.md` (memória).
2. **O cartão de admissão de exame** (canto cortado + perfuração) no painel do hero.
3. **Faixas inclinadas** no pé do hero, com os códigos das provas e PT-BR / EN-US rolando.

Foi isso que, nas palavras do usuário, "tirou a cara de IA" da página. Não diluir com mais ornamento.

## Cores (tokens)

Sempre variáveis CSS, nunca hex solto. O tema escuro é o padrão e o único aprovado até agora. O nome `--brass` é histórico; semanticamente é **acento principal**, e `--petrol` é o **acento secundário**. (Renomear para `--accent` / `--accent-2` quando a página for refatorada para produção.)

| Token | Escuro (paleta B, "ciano ops") | Uso |
|---|---|---|
| `--paper` | `#070B12` | fundo da página |
| `--surface` | `#0E1520` | cards, painéis |
| `--surface-2` | `#152033` | trilhos, popovers, hover |
| `--ink` | `#E6EEF7` | texto principal |
| `--ink-muted` | `#BCC9D8` | texto secundário, rótulos, parágrafos de apoio |
| `--border` | `rgba(143,190,255,.17)` | bordas 1px |
| `--brass` (acento) | `#2FD4FF` | CTA, destaque, código gigante, rótulo de seção, sublinhado do título |
| `--brass-ink` | `#BFF1FF` | texto sobre fundo de acento translúcido |
| `--petrol` (acento 2) | `#7EE787` | eyebrows, cabeçalhos de grupo, notas |
| `--critical` | `#FF7A7A` | erro, resposta errada, alerta |
| `--success` | `#5EE6A0` | acerto, incluído, terminal |
| `--bf-red` | `#FF2D4F` | **só campanha** (faixa Black Friday). Nunca fora dela: vermelho no produto significa erro |

Regras:
- Ciano é o único acento vivo e aparece com intenção: 1 CTA primário por tela, o código gigante, o rótulo da seção e detalhes. Se tudo é ciano, nada é.
- Texto sobre ciano sólido: `#1A1200`.
- `critical` e `success` só significam erro e acerto. Nunca decoração.
- **Texto de leitura nunca mais escuro que `#BCC9D8`** no tema escuro (o usuário achou o cinza anterior apagado). Só estado desabilitado ou "em breve" pode ficar atenuado, e pouco (opacidade 0.9 nos cards, 0.68 em item não incluído).
- Contraste mínimo AA em tudo. Medir, não estimar (`better-colors`).
- Tema claro: não existe versão aprovada. A variante F (papel `#F2F0E8`, cobalto `#1B3BFF`) do comparador é a candidata. Não entregar tema claro sem o usuário aprovar.

## Tipografia

- **Somente sem serifa.** Trio escolhido em 10/11/2026:
  - `--font-display`: **Bricolage Grotesque**, 800 em títulos, `letter-spacing: -0.03em`, `line-height` 1.0 a 1.1, `text-wrap: balance`, `font-optical-sizing: auto`. Títulos, números grandes, código da prova, nome do pacote. Não em parágrafos.
  - `--font-body`: **Inter Tight** 400/500/600.
  - `--font-mono`: **Geist Mono** 400/500/700. Rótulos, códigos, tags, botões, cabeçalhos de tabela, terminal. Caixa alta com `letter-spacing` 0.04 a 0.1em em rótulos. `tabular-nums` em números.
  - Fallbacks: display `"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif`; body `"Inter Tight", ...`; mono `"Geist Mono", ui-monospace, "Cascadia Code", monospace`. Em produção, hospedar as fontes no próprio site.
- **Título do hero:** `clamp(2.1rem, 4.3vw, 3.45rem)`, cerca de 55px no desktop. O tamanho anterior (80px) foi considerado grande demais pelo usuário. Não voltar a crescer.
- Escala fluida `--step--1` a `--step-6`. Para o código gigante e números de destaque é permitido ir além com `clamp()`.
- Medida de leitura até 60 a 65ch.
- Contraste de personalidade: display expressivo + mono técnico. Um elemento muito grande por seção, o resto contido.

## Forma, espaço e bordas

- `--radius: 3px`. Cantos quase retos, nunca pílula nem card arredondado.
- Linguagem de formas com papéis (o usuário rejeita "bordas sempre iguais"):
  - canto **cortado** (`clip-path`, 10 a 20px): botão primário, cartão de admissão, cartões de PBQ e de pacote, painel do seletor de pacotes;
  - canto **reto** com borda 1px: conteúdo comum;
  - **barra lateral de 3px** em acento que cresce (`scaleY`) no hover: estado e card clicável;
  - **tracejado**: "em breve" e estado vazio.
- **Divisor entre seções:** linha de 1px e um **rótulo `#âncora`** (aba em acento com canto cortado mostrando o `id` da seção, ex.: `#certificacoes`). A régua de tracinhos antiga foi **removida de vez**: o usuário não gosta. Nunca ◆ nem ornamento solto como divisor.
- **Ritmo de espaçamento:** o espaço entre grupos é pelo menos o dobro do espaço dentro de um grupo. Tokens: `--gap-in: 0.75rem`, `--gap-block: clamp(2.75rem, 5vw, 3.75rem)`, `--sec-pad: clamp(4.5rem, 9vw, 8rem)`, `--card-gap: 1.75rem`. Referência de respiro: examtopics.com (o que limpa a página é o espaço entre blocos, não a quantidade de conteúdo).
- **Decoração nunca cobre letras.** Faixas, códigos e fundos passam por trás ou ao lado do texto, nunca por cima. Regra vinda de correção do usuário (faixa Black Friday cruzando o título).
- Largura máxima `--maxw: 72rem`. Sombras raras e leves.

## Interação e movimento

- Card clicável e alternativa de questão: no hover e no foco, sobe 3px (ou desloca 5px), borda vira acento, barra lateral cresce em 0.22s.
- Botão primário: sobe 2px e clareia. Botão fantasma: sublinhado em acento 2 que cresce.
- Faixas inclinadas (`.tape-run`): rolagem contínua lenta (40 a 80s por ciclo), uma em cada sentido.
- Troca do código da prova: entra de baixo com fade em 0.5s (`cert-swap`).
- Durações entre 0.15 e 0.3s para feedback. Movimento sempre com função. `prefers-reduced-motion` desliga faixas, ciclo do código, cursor piscando e contadores.
- Tokens de movimento (15/11/2026): `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` é o padrão de toda transição (160ms); `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` para algo que se move na tela (sublinhado das abas). Nunca `transition-all`: nomear as propriedades. No Tailwind 4, `translate` e `scale` são propriedades próprias: listar `translate`/`scale`, não `transform`.
- Pressão: botões e alternadores em `scale(0.97)`, superfícies grandes (alternativas) em `0.99`. Menus abrem do gatilho com opacidade e escala 0.97 em 200ms; fechar é instantâneo.
- Entrada do hero uma vez no carregamento, com tempos por importância. Pausa global (WCAG 2.2.2) só para o movimento contínuo: faixas, cursor, ciclo do código e cronômetro.
- Cuidado com containers que rolam (`overflow-x: auto`): eles cortam o hover vertical. Dar folga com padding e margem negativa (correção feita no carrossel de depoimentos).

## Estrutura da Home (validada em 11/11/2026, Variante 1)

Hero geral (promessa + cartão do catálogo + números da plataforma + faixas) → Catálogo com busca e filtros, agrupado por área, com roadmap ("Disponível agora" / "Em breve") → Três módulos em abas → Como funcionam as PBQs (4 formatos) → PT-BR e EN-US lado a lado → Experimente uma questão → Pacotes (seletor com nome gigante) → Comparativo → Depoimentos (ilustrativos até haver reais) → FAQ → CTA final.

Atualização de 15/11/2026 (passo anti-IA, mesma ordem de seções):
- O cartão de admissão do hero mostra uma questão de verdade (modo treino, cronômetro, explicação).
- Módulos abre com o **mapa da prova**: peso oficial dos domínios da Security+ SY0-701 (12, 22, 18, 28, 20%) numa barra proporcional. É o momento único da página; não criar outro igual.
- PBQs com hierarquia: terminal em destaque, três formatos menores. Nunca quatro cartões iguais.
- FAQ em duas colunas com título fixo. Fecho com os sete códigos do catálogo em tipografia (disponível em ciano com link, em breve em contorno).
- Títulos nomeiam a coisa (ex.: "Certificações disponíveis e no roadmap"), não slogan. Nada de "Pronto para...?".

Home enxuta de 15/11/2026 (base anterior guardada na etiqueta git `variante-2`): Hero com selos flutuantes em volta da questão → Grade de qualidade (quadrados, quase sem texto) → Catálogo (cartões só com código, nome e status) → Como funciona (abas com a tela do produto grande e idioma trocando ao vivo) → Mapa da prova → Pacotes com três linhas do comparativo → FAQ. O fecho com os códigos do catálogo saiu a pedido do usuário (15/11/2026). Regra: uma frase por bloco, o produto fala. Depoimentos fora até haver reais.
- Acento quente `--progress: #FFB547` (âmbar), só em progresso e conquista dentro das telas do produto. Contraste 11,2 no fundo e 10,4 no cartão; matiz a mais de 50° de todas as outras cores. Nunca em botão nem em título.

A Home é **geral**: fala da plataforma e do catálogo. O que é de uma certificação só (ticket com código, números da prova, demo) pertence à **página de cada certificação**, cujo molde é `the-lords-academy-v3.html`.

Pacotes por certificação, nunca assinatura única: **Simulado**, **Estudo Completo**, **Full + Mentoria**. Valores não definidos: não inventar. Pendência aberta: em qual pacote entra o resumo completo (não afirmar na página até o usuário decidir).

## Voz e texto

- Bilíngue PT-BR / EN-US em todo texto visível (`data-pt` / `data-en`). O alternador usa `textContent`: **nenhuma marcação dentro** de um elemento bilíngue.
- Tom direto, confiante, técnico. Sem exagero de vendedor.
- Promessa-modelo: "Domine sua certificação antes que a prova te domine."
- Palavras de produto: simulados cronometrados, banco de questões, resumos, PBQs interativas, blueprint oficial, domínios.
- **Nunca "dumps"** em texto público.
- Sem promessa de aprovação, sem número inventado, sem depoimento inventado (os atuais estão marcados como ilustrativos).
- **Proibido travessão (—) e meia-risca (–)** em qualquer texto, inclusive `<title>`, meta, botões e e-mails. Reescrever com ponto, vírgula, dois pontos, parênteses ou "|" em títulos. Antes de entregar, buscar os dois caracteres e zerar.
- Evitar tiques de IA: trio de adjetivos, "não é só X, é Y", exclamações.
- Campanhas (ex.: Black Friday): só nome e data enquanto não houver oferta real. Nunca escrever desconto ou percentual inventado.

## O que evitar

- Serifa; emoji como ícone; ◆ e ornamentos soltos; régua de tracinhos.
- Grade, pontos e scanlines como fundo (é o fundo "de site feito por IA", rejeitado em 11/11/2026). O fundo é o código da prova.
- Gradiente roxo e azul, glassmorphism, blobs, três cards idênticos sem hierarquia.
- Vermelho fora da campanha. Mais de uma família de acento por seção.
- Hex solto; tamanho fora da escala; contraste abaixo de AA; texto secundário apagado.
- Substituir algo que existe quando o usuário pediu para acrescentar.

## Registro de feedback (atualizar a cada correção: regra, motivo, o que fazer no lugar)

- Tipografia 100% sem serifa (12/08/2026). Preferência do usuário.
- Divisor ◆ trocado por régua (08/2026); régua **removida** (11/11/2026): o usuário não gostou dos tracinhos. No lugar: rótulo `#âncora`.
- Visual "robótico, genérico, bordas e letras sempre iguais" (10/11/2026). No lugar: trio de fontes, formas com papéis, hover que responde.
- Referências de gosto: breachlab.org, pwn.college, hackthebox, tryhackme; certiprof.com/pt (dinamismo, faixas, tipografia de campanha); examtopics.com (respiro). Regra do usuário: **entender e adaptar, nunca copiar**; modelar o nosso design usando as skills.
- Fontes "gamer" (Orbitron) descartadas: soam como curso de hacking de internet.
- Sem travessão (10/11/2026): parece texto de IA.
- Fundo com grade/pontos rejeitado (11/11/2026): "muito comum em sites feitos por IA". No lugar: código da prova gigante (fundo H). Foi o que o usuário mais gostou.
- Paleta B ciano escolhida como base (11/11/2026). A nota antiga "validar acentos extras" está resolvida: o acento é o ciano, verde de apoio, e vermelho só em campanha.
- Código do fundo muda por certificação (11/11/2026). Códigos confirmados pelo usuário: CySA+ CS0-004, PenTest+ PT0-003.
- Variante 1 salva (11/11/2026): o formato que o usuário mais gostou. Está congelada em `variantes-salvas/variante-1/`.
- Título do hero grande demais (11/11/2026). No lugar: 55px no desktop.
- Faixa cruzando o título "atrapalha a visão" (11/11/2026). No lugar: decoração nunca cobre letras.
- Texto cinza apagado sobre o preto (11/11/2026). No lugar: `--ink-muted: #BCC9D8`.
- Faixa Black Friday em vermelho e preto, com mais contraste (11/11/2026). Vermelho só na campanha.
- Troquei uma faixa existente quando o usuário pediu uma nova (11/11/2026). No lugar: acrescentar sem substituir.
- Skills subutilizadas (14/11/2026): em 15 ajustes, só 2 skills invocadas. No lugar: a tabela de roteamento acima, repetida em `CLAUDE.md`, mais um gancho em `.claude/settings.json` que lembra ao editar páginas.
- "Sem parecer design genérico de IA" (15/11/2026). No lugar: hero mostra o produto real, base de movimento com curvas próprias, seções com composições diferentes e um único momento memorável ligado à prova (mapa da prova). Referência de execução: Lovable (mesma stack).
- Reforma gráfica de 15/11/2026 (pedido: "muito cara de IA, mais smooth, chamativo e confortante"; base anterior na etiqueta git `variante-3`): cantos arredondados no lugar do canto cortado (utilitários `cut-*` agora são raio de 12 a 24px com brilho no topo e sombra macia), borda mais suave, sem linha entre seções (o `#âncora` virou etiqueta em pílula), botões, abas, filtros e rótulos em texto normal; letra mono só na interface do produto (cronômetro, terminal, contadores, códigos). Halo ciano atrás da questão do hero, brilho no botão principal, rolagem suave e cada seção surgindo uma vez ao entrar na tela.
- Design "frio" e texto "cru" sobre o fundo (15/11/2026). Causa: todos os neutros puxavam para o azul. No lugar: neutros grafite quase sem cor e texto em branco levemente quente, ciano intocado. Fundo `#0D0E11`, cartão `#18191D`, superfície `#23252A`, texto `#F0ECE5`, texto secundário `#CEC8BF` (mais claro que o antigo limite `#BCC9D8`), borda `rgba(240,236,229,.09)`. Contrastes medidos: texto 16,4, secundário 11,6 e ciano 11,0 sobre o fundo. A tabela de tokens acima é anterior a esta troca: valem estes valores.
- Referência do usuário: cópia feita no Lovable (localhost-access-lantern.lovable.app, 15/11/2026), "não senti diferença" com os neutros grafite. Adotado dela: itálico com serifa Instrument Serif como ACENTO (segunda metade do título em ciano, "The" da marca, nomes de grupo do catálogo), títulos Bricolage peso 600, título do hero maior (até 6rem) com sublinhado desenhado à mão, corpo em Geist, fundo ardósia `#070F17` com leve luz ciano, cartão `#101A25`, texto `#F3F0E9`, secundário `#BEC9D1`, botões e selos em pílula, selos do hero coloridos e inclinados, letras das alternativas em círculo, catálogo em lista de linhas. ATENÇÃO: isto reverte duas regras antigas ("somente sem serifa" e "título do hero 55px"); o usuário trouxe a referência, mas confirmar com ele. Mantido nosso: faixa diagonal da Black Friday, código gigante, cartão de admissão.
- 15/11/2026: o usuário entregou a especificação completa da cópia (`lords-academy-site.json` na raiz do projeto, versão 2.0) e pediu para copiar. A Home agora é a portabilidade dela (`components/lovable/`, textos em `content/site.ts`, estilo em `app/globals.css`): editorial, fundo grafite claro `oklch(0.27 0.012 252)`, seções numeradas 01 a 06, final de cada título em Instrument Serif itálico ciano, linhas finas no lugar de caixas, Black Friday em barra no topo (sem faixa inclinada), faixas de códigos retas, grão de papel, revelação suave ao rolar. Esta direção substitui as regras antigas de forma desta página (canto cortado, rótulo #âncora, faixa diagonal, só sem serifa, título 55px). Os tokens da versão anterior da cópia (fundo azul-tinta) estão no JSON em `tokens_versao_anterior_v1_fundo_escuro`.
- Cabeçalho "sobrecarregado" (15/11/2026). No lugar: sem "Home" (a marca volta ao topo), Certificações primeiro com lista curta (código + nome + "ver todas"), idioma em seletor PT | EN, Área do Cliente discreta com ícone, um só botão cheio, degradê no topo para o código que cai não passar atrás do menu, ponto ciano na seção atual. Barra da Black Friday sem a frase repetida.
- Visual do cabeçalho (15/11/2026). Cabeçalho em cápsula flutuante sempre visível, com margem em volta (o usuário pediu separação das seções). Antes ela só aparecia ao rolar: (só o fundo entra, o conteúdo não se mexe) com uma linha ciano de progresso da leitura na base, como a barra do simulado. Realce em pílula desliza entre os itens do menu sob o mouse.
- Tipografia reta, sem serifa e sem cursiva (15/11/2026, dica de um amigo do usuário, aprovada por ele). Família Noto: Noto Sans no texto, Noto Sans Display nos títulos (largura 92%), Noto Sans Mono na interface do produto. Destaque no fim dos títulos por cor e peso (utilitário `title-accent`: ciano, peso 500), nunca itálico. Hierarquia só por tamanho e espessura. Exceções decididas pelo usuário: o "The" da marca (cabeçalho e rodapé) continua em Instrument Serif itálico, e os nomes dos fabricantes na faixa mantêm as fontes no estilo de cada marca. Versão anterior na etiqueta git `variante-5`.
- Ajustes de 15/11/2026: títulos com `line-height` 1.08 (antes 0.95, as linhas encostavam). Certificação em breve com código em letra cheia `text-faint` e selo tracejado com relógio "Em breve", nunca contorno vazado. Marca: "The Lords" em Noto Sans Display negrito vermelho (`text-promo`) e "Academy" em Instrument Serif itálico; no rodapé, mesma posição e tamanho de antes (o usuário rejeitou mudar o tamanho).
- Catálogo em grade de cartões (17/11/2026, referência offsec.com/courses): arte no topo com o emblema do tipo de prova (escudo, rede, nuvem) em anel com nós de circuito, tingido com a cor suave do fabricante e o nome dele na fonte da marca; nome completo grande; código em etiqueta (ciano se disponível, tracejada se em breve). As tabelas por grupo saíram: o usuário não gostou.
- 17/11/2026: moldura "Colchetes" virou padrão fixo dos painéis grandes (canto 6px, colchetes ciano com brilho); seletor de bordas removido. Rodapé no padrão de mercado (referência offsec.com): marca pequena com a linha do que fazemos, links à direita, aviso legal e copyright embaixo. A marca gigante no rodapé foi rejeitada.
- Títulos "grandes e grosseiros" (17/11/2026). No lugar: peso 600 (não 700), largura normal (não 92%), espaçamento -0.018em; título de seção até 52px, título do hero até 64px, subtítulo de bloco até 42px.
- Pacotes "mais destacados" (17/11/2026). No lugar da tabela como peça principal: três cartões em degraus (Nível 1, 2, 3, barra de três segmentos como a do simulado), cada um mostra só o que soma ao anterior ("Tudo do Simulado, mais:"), Estudo Completo em destaque com selo "Recomendado" (recomendação nossa, não número de vendas), Colchetes, brilho ciano e botão cheio; os outros com botão de contorno. Canto 6px. Sem preço: "Valor na página de cada certificação". A tabela completa continua, recolhida em "Ver a comparação completa".
- Comparativo "Do jeito antigo / Com The Lords Academy" saiu de Pacotes e foi para Como funciona (17/11/2026), em quatro quadros (dois por linha no tablet, quatro a partir de 1280 px), com o novo Resumo Completo primeiro: o usuário o considera nosso diferencial (do zero ao nível da prova, caso de uso real em cada tópico, ferramentas, comandos reais comentados parâmetro por parâmetro). Em qual pacote o resumo entra continua em aberto: não afirmar.
- 17/11/2026: título do catálogo só "Certificações"; filtro de Status (Todas, Disponíveis, Em breve) removido, ficam a busca e os fabricantes; Pacotes sem a comparação recolhida (só os cartões); botão "Pausar animações" removido de vez: as animações rodam sempre (o usuário aceitou abrir mão do controle de pausa da WCAG 2.2.2).
- Cabeçalho que some ao rolar (17/11/2026): fixo no começo da página (até 80 px); rolando para baixo some; rolando para cima aparece e some de novo após 1,8 s parado; mouse no topo da tela (72 px) traz de volta e ao sair some; Tab no menu também; menu aberto segura. 300 ms, curva ease-out da marca. REJEITADO no mesmo dia: seções com altura mínima de uma tela (criou espaços gigantes entre seções) e o comparativo virar seção própria "Diferenciais". Não criar seção nova nem esticar seções sem o usuário pedir com essas palavras; o comparativo fica dentro de Como funciona.
- Âncoras (17/11/2026): o título da seção chega logo abaixo do cabeçalho em qualquer largura (scroll-padding-top = 5,75rem menos o espaço de cima da seção; antes 6rem fixos deixavam um vão enorme). Todo link "#secao" rola suave e rápido (components/lovable/SmoothAnchors.tsx): curva --ease-in-out da marca, 380 a 700 ms pela distância, rodinha ou toque interrompe, foco vai para a seção.
- Cabeçalho (18/11/2026): fundo próprio mais escuro que a página (token `--chrome`, oklch 0.255 0.012 252 a 92%; texto 14,7, secundário 11,8, ciano 10,1) e cápsula redonda trocada pela moldura Colchetes (canto 6px, colchetes ciano com brilho). Botões, seletor PT | EN e realce do menu com canto 6px ou 4px; só os pontos continuam redondos. Opções vistas e recusadas: fundo mais claro, barra inteira colada no topo, ilhas separadas. Backup na etiqueta git `variante-7`.
- Qualidade e Como funciona (20/11/2026): nada de tempo de uma prova só ("90 min" era da Security+): o tempo aparece genérico, "no tempo e na composição oficiais de cada prova". O título vago "Por que cada alternativa erra" virou "Cada erro vira duas lições": por que a alternativa está errada E qual pergunta a tornaria a certa (o usuário quer destacar isso, ajuda com variações da prova real). Item novo "Resumo completo explicado" e aba nova "Resumo Explicado" com miniaturas de páginas reais do resumo da CySA+ (public/amostras), que abrem em tamanho de leitura. Backup na etiqueta `variante-8`.
- Três módulos (20/11/2026): Resumos e Resumo Explicado viraram uma aba só, "Resumo Explicado" (páginas reais do resumo), e o número do topo continua "3 módulos: resumo explicado, simulados e PBQs". O cronômetro do item de tempo deixou de ser ícone dentro de anel (parecia IA e ficava fora do centro): agora é um cronômetro desenhado em SVG, com coroa, botão lateral, 12 marcações e o tempo restante em ciano, centralizado na coluna. Backup na etiqueta `variante-9`.
- _(próximas correções entram aqui)_
