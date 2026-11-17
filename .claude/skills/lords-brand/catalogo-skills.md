# Portão de skills e catálogo (avaliado em 17/11/2026)

Pedido do usuário (17/11/2026): todas as skills de desenvolvimento são avaliadas antes de qualquer execução, e a escolha de qual seguir em cada tarefa é feita por este portão. Esta lista é a fonte da verdade do roteamento; `CLAUDE.md` e o gancho `.claude/hooks/skill-gate.py` apontam para cá.

## O portão (seguir nesta ordem, em toda mensagem do usuário)

1. **A tarefa toca o site?** Código, texto visível, visual, estrutura, animação, acessibilidade, desempenho da página. Pergunta, conversa, leitura, git, memória e configuração do Claude não tocam: responder sem skill.
2. **Marca primeiro.** `lords-brand` precisa estar carregada neste turno ou desde o último resumo de contexto.
3. **Classificar** pela tabela "Tipo de tarefa" abaixo. Uma responsável por área tocada (tarefa mista passa por mais de uma) e até duas de apoio.
4. **Invocar com a ferramenta Skill antes de gravar qualquer arquivo do site.** Ler ou lembrar não conta. O gancho bloqueia `Edit`, `Write` e comandos que gravam em arquivos do site sem isso.
5. **Anunciar.** A resposta abre com uma linha `Skills: nome (motivo), nome (motivo)` e fecha dizendo o que cada uma decidiu.
6. **Fechar seção:** `web-design-guidelines` + `better-accessibility` + verificação visual no Playwright (1440, 768, 375 px, console limpo).
7. **Conflito:** a `lords-brand` vence qualquer skill. Pedido explícito do usuário vence a `lords-brand` (e a marca é corrigida no mesmo turno).

Skills marcadas "só o usuário" têm `disable-model-invocation`: eu não consigo chamá-las. Quando forem as melhores, sugiro o comando (`/prototype`, `/learn-taste`, `/review-animations`) e sigo com a alternativa indicada.

## Tipo de tarefa: responsável e apoio

| Tipo de tarefa | Responsável | Apoio |
|---|---|---|
| Seção ou página nova, direção visual, "está genérico" | `frontend-design` | `impeccable`, `design-taste-frontend` (critério) |
| Ajuste visual pontual (peso, tamanho, "grosseiro", "pesado") | a `better-*` da propriedade | `impeccable` (quieter ou bolder) |
| Cor, paleta, contraste, cor nova | `better-colors` | `ui-ux-pro-max` |
| Fonte, tamanho de letra, peso, entrelinha, quebra | `better-typography` | `ui-ux-pro-max` |
| Espaçamento, grade, alinhamento, responsivo, celular | `better-layout` | |
| Texto da interface PT-BR e EN-US (`content/site.ts`) | `better-writing` | |
| Polimento de componente, detalhe invisível, hover, foco visual | `emil-design-eng` | `impeccable` (polish) |
| Animação ou transição nova | `animate` | `animation-vocabulary` |
| Vários elementos animando juntos | `choreograph` | `animate` |
| Animação travando, propriedade, `will-change` | `animation-performance` | |
| "O que poderia animar?" | `find-animation-opportunities` | |
| Auditoria de movimento da página toda | `improve-animations` | `review-animations` (só o usuário) |
| "Movimento demais", tirar animação | `remove-animations` | |
| Referência de site, benchmark, "parece IA" | `design-taste-frontend` | `frontend-design` |
| Componente shadcn/ui, variantes, tema, Tailwind | `shadcn` | `ui-styling` |
| Estrutura React/Next: componentes, client/server, dados, carregamento | `vercel-react-best-practices` | |
| Estressar com dados ruins (nome longo, vazio, emoji) | `break-ui` | |
| Teclado, foco, leitor de tela, reduzir movimento, zoom | `better-accessibility` | |
| Revisão antes de fechar seção ou publicar | `web-design-guidelines` | `impeccable` (audit), `better-accessibility` |
| Fluxo (compra, Área do Assinante) em diagrama | `excalidraw-diagram` | |
| Banco, permissões, Supabase (Área do Assinante) | `supabase-postgres-best-practices` | |
| Várias versões de uma ideia para escolher | `prototype` (só o usuário) | `frontend-design` |
| Transformar correções do usuário em regras | `learn-taste` (só o usuário) | registro de feedback da `lords-brand` |

## Avaliação de cada skill

### Base

| Skill | O que faz | Usar aqui | Cuidado |
|---|---|---|---|
| `lords-brand` | Marca, paleta, fontes, voz, regras fixas, registro de feedback | Sempre, primeiro | É a fonte da verdade; corrigir quando divergir do código |

### Direção visual

| Skill | O que faz | Usar aqui | Cuidado |
|---|---|---|---|
| `frontend-design` | Direção estética deliberada, plano de tokens, crítica antes de construir | Seção nova, refazer uma seção, "genérico" | Não trocar paleta nem fontes da marca; a ousadia vai num só elemento |
| `impeccable` | Comandos `shape`, `critique`, `audit`, `polish`, `quieter`, `bolder`, `distill`, `harden` | Apoio: `quieter` para "pesado", `polish` antes de fechar, `audit` técnico | Pede PRODUCT.md e DESIGN.md: usar a `lords-brand` como esse contexto |
| `design-taste-frontend` | Padrão figma.com e x.ai, scripts de checagem, fotos reais, shaders | Critério e referências, benchmark de sites | Opinativa: uma seção por tela, fotos de pessoas e shaders contrariam a marca. Não rodar seus scripts de sorteio |
| `frontend-design-ultimate` | Site estático React + Tailwind + shadcn do zero (Vite ou Next) | Só se um site novo do zero for pedido | O projeto já existe: não usar para mudanças na Home |
| `ui-ux-pro-max` | Banco pesquisável: estilos, paletas, pares de fonte, guias de UX | Apoio para cor e tipografia, consulta de padrões | Sugestões de paleta ou fonte não entram sem a `lords-brand` aprovar |

### Fundamentos (as `better-*` são checagens: o que apontam como falha se corrige)

| Skill | O que faz | Usar aqui | Cuidado |
|---|---|---|---|
| `better-colors` | Paleta, tokens semânticos, conversão, medição de contraste | Qualquer cor nova ou ajuste de contraste | Medir, não estimar |
| `better-typography` | Escala, peso, entrelinha, medida, quebra, números tabulares | Títulos, textos, códigos | Não propõe fonte nova sem pedido |
| `better-layout` | Agrupamento, alinhamento, ordem, responsivo, espaço para tradução | Grades, cartões, rodapé, celular | Testar 320 px e 200% de zoom |
| `better-writing` | Textos de interface, consistência de termos, erros e vazios | Todo texto novo em PT-BR e EN-US | Sem travessão, sem "dumps", sem número inventado |
| `better-accessibility` | WCAG 2.2: teclado, foco, ARIA, nomes, movimento, zoom | Toda interação nova e ao fechar seção | Contraste: mede a `better-colors`, julga esta |
| `emil-design-eng` | Polimento e detalhes invisíveis, curvas, pressão de botão | Componentes interativos, hover, estados | Revisão sempre em tabela Antes, Depois, Por quê |

### Movimento

| Skill | O que faz | Usar aqui | Cuidado |
|---|---|---|---|
| `animate` | Cria uma animação decidindo se anima, propósito, curva, duração, saída | Toda animação nova | Curvas da marca: `--ease-out` e `--ease-in-out` |
| `choreograph` | Ordem e sobreposição de vários elementos (hero, listas, troca de painel) | Entrada do hero, revelação de cartões, abas | Uma coreografia memorável por página |
| `animation-performance` | Propriedades compostas, quadros perdidos, `will-change` | Faixa de fabricantes, algo travando | Só `transform` e `opacity` em movimento contínuo |
| `animation-vocabulary` | Glossário: descrição vaga para o nome certo do efeito | Quando o usuário descreve um efeito sem nome | Só nomeia, não constrói |
| `find-animation-opportunities` | Propõe onde animar (só leitura) | "O que dá para animar aqui?" | Não implementa |
| `improve-animations` | Auditoria e plano priorizado do movimento da página (só leitura) | Revisão geral de movimento | Não implementa; a execução vai para a `animate` |
| `remove-animations` | Remove movimento sem função | "Tem animação demais" | Só subtrai |
| `review-animations` | Crítica rígida de uma animação | Só o usuário (`/review-animations`); eu uso a `emil-design-eng` no lugar | |

### Stack e qualidade de código

| Skill | O que faz | Usar aqui | Cuidado |
|---|---|---|---|
| `shadcn` | Adicionar, compor e corrigir componentes shadcn/ui, tema, presets | Qualquer componente em `components/ui` ou novo shadcn | Nunca o visual padrão: tema da marca sempre |
| `ui-styling` | shadcn + Tailwind + Radix, temas, dark mode | Apoio da `shadcn` | Mesmo cuidado |
| `vercel-react-best-practices` | Desempenho React e Next (render, dados, bundle) | Componentes novos com estado, dados, imagens, páginas novas | Ativa desde a troca para Next.js (15/11/2026) |
| `break-ui` | Dados de pior caso atrás de um alternador | Cartões do catálogo, pacotes, Área do Assinante | Remover o alternador antes de publicar |
| `web-design-guidelines` | Revisão contra as Web Interface Guidelines (busca as regras na hora) | Ao fechar seção e antes de publicar | Precisa de acesso à internet |

### Ferramentas e fora do uso atual

| Skill | O que faz | Situação |
|---|---|---|
| `excalidraw-diagram` | Diagramas de fluxo | Fluxos de compra e Área do Assinante |
| `supabase-postgres-best-practices` | Banco Postgres, RLS, migrações | Só quando a Área do Assinante começar |
| `prototype` | Várias versões com seletor visual | Só o usuário (`/prototype`) |
| `learn-taste` | Correções viram regras | Só o usuário (`/learn-taste`); eu registro no feedback da `lords-brand` |
| `browser-use` | Navegador via CDP | Não usar: o navegador do app e o Playwright cobrem |
| `valyu-best-practices` | API de busca paga | Não usar sem pedido |
| `frontend-design:frontend-design` (plugin) | Mesma skill da pasta do projeto | Usar a do projeto |
