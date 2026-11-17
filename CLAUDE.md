@AGENTS.md

# The Lords Academy: site e plataforma

Plataforma de preparação para certificações de TI (simulados, resumos, PBQs), vendida por pacote dentro de cada certificação. Este é o projeto de produção: **Next.js 16 + Tailwind CSS v4 + shadcn/ui (Base UI) + lucide-react**. Regras de marca completas: `.claude/skills/lords-brand/SKILL.md`.

Este repositório substitui os HTMLs gerados por script da pasta antiga (`OneDrive\Área de Trabalho\Claude`). Aquela pasta continua como referência visual: `variantes-salvas/variante-1/` é a Home aprovada, congelada, e `verificacao-visual/` guarda as capturas.

## Roteamento de skills (obrigatório)

**Portão de skills:** toda tarefa que toca o site passa primeiro pelo catálogo `.claude/skills/lords-brand/catalogo-skills.md` (avaliação de todas as skills e qual seguir em cada tipo de tarefa). O gancho `.claude/hooks/skill-gate.py` bloqueia gravar arquivo do site sem a `lords-brand` e sem a skill responsável invocadas. Abrir a resposta com `Skills: nome (motivo)`.

Antes de cada tarefa de design, invoque a skill responsável com a ferramenta Skill. Não basta "lembrar" dela. Diga ao usuário qual skill usou.

| Tarefa | Responsável | Apoio |
|---|---|---|
| Qualquer coisa da marca (sempre, primeiro) | `lords-brand` | |
| Seção ou página nova, direção visual | `frontend-design` | `impeccable`, `frontend-design-ultimate` |
| Componentes shadcn/ui, tema, variantes, Tailwind | `shadcn` | `ui-styling` |
| Cor, paleta, contraste, cor nova | `better-colors` | `ui-ux-pro-max` |
| Tamanho de letra, escala, quebra de texto | `better-typography` | `ui-ux-pro-max` |
| Espaçamento, agrupamento, responsivo, celular | `better-layout` | |
| Textos de interface, PT-BR e EN-US (`lib/content.ts`) | `better-writing` | |
| Polimento de componente, detalhe invisível | `emil-design-eng` | `impeccable` |
| Criar animação ou transição nova | `animate` | `animation-vocabulary` |
| Vários elementos animando juntos | `choreograph` | `animate` |
| Animação travando, propriedade certa | `animation-performance` | |
| "O que poderia animar aqui?" | `find-animation-opportunities` | |
| Auditar o movimento da página toda | `improve-animations` | `review-animations` |
| Tirar animação, "movimento demais" | `remove-animations` | |
| Referências de sites, "parece IA" | `design-taste-frontend` | `learn-taste` |
| Estressar componente com dados ruins | `break-ui` | |
| Protótipo rápido de uma ideia | `prototype` | |
| Desempenho de React e Next | `vercel-react-best-practices` | |
| Banco de dados, permissões (Área do Assinante) | `supabase-postgres-best-practices` | |
| Teclado, foco, leitor de tela, reduzir movimento | `better-accessibility` | |
| Revisão antes de fechar uma seção | `web-design-guidelines` | `impeccable` (audit), `review-animations` |
| Fluxos (compra, Área do Assinante) | `excalidraw-diagram` | |

`design-taste-frontend` e `frontend-design-ultimate` são opinativas (fotos reais, shaders, fontes "proibidas" que nós usamos). Quando contradizerem a `lords-brand`, a marca vence. shadcn/ui só entra com o tema da marca: nunca usar o visual padrão.

O gancho do portão em `.claude/settings.json` bloqueia gravar `.tsx`, `.css` e arquivos de `app/`, `components/`, `content/` e `lib/` sem as skills. Se o bloqueio aparecer, invoque e repita.

## Verificação visual (ao fechar uma seção)

1. `npx tsc --noEmit` e `npx eslint app components lib` limpos.
2. `npm run dev -- --port 3000` e abrir `http://localhost:3000/` com o Playwright MCP.
3. Console sem erros nem avisos (`browser_console_messages`).
4. Capturas de página inteira em 1440, 768 e 375 px, sem rolagem lateral, comparadas com a captura anterior.
5. `web-design-guidelines` e `better-accessibility` antes de dar como pronto.

## Estrutura

- `lib/content.ts`: **todo o texto visível**, em `{ pt, en }`. Texto novo nasce aqui, nos dois idiomas.
- `lib/i18n.tsx`: idioma (`useLang`, `t()`), troca o `lang` do `<html>`.
- `app/globals.css`: tema da marca (tokens shadcn mapeados para a paleta ciano), utilitários (`cut-10`, `cut-16`, `label-mono`, `text-outline-primary`) e peças de assinatura (`.hero-bg`, `.section-tag`, faixas, campanha).
- `components/site/*`: seções da Home. `components/ui/*`: shadcn, com variantes da marca (`Button` brand/brandGhost, `Toggle` chip/segment).
- Fontes via `next/font` (Bricolage Grotesque, Inter Tight, Geist Mono), auto-hospedadas.
- Skills de terceiros não vão para o git: restaurar com `npx skills experimental_install -a claude-code` (lista em `skills-lock.json`). Só `lords-brand` e `frontend-design` ficam versionadas.

## Regras fixas

- Nunca travessão (—) nem meia-risca (–) em nenhum texto, nem nas respostas.
- Não usar a palavra "dumps" em texto público.
- Não inventar preço, desconto, código de prova, depoimento ou número de aprovação. Perguntar.
- Decoração nunca cobre letras. Texto de leitura no tema escuro nunca mais escuro que `#BCC9D8`.
- Quando o usuário pede algo novo, acrescentar sem substituir o que já existe.
- Botão da Base UI renderizado como link precisa de `nativeButton={false}`.
- Campanha (faixa Black Friday): `campaign` em `lib/content.ts`. Só nome e data; desligar com `active: false` depois da data.
- Antes de publicar: trocar os links dos cards "Disponível agora" (hoje apontam para protótipos privados do claude.ai) por páginas reais.
