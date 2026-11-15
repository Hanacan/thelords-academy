# -*- coding: utf-8 -*-
"""Gancho PreToolUse (Edit|Write): lembra qual skill e responsavel pelo tipo de arquivo
que vai ser editado. Le o JSON do stdin e devolve additionalContext. Nunca bloqueia.
Lista completa de roteamento: CLAUDE.md e .claude/skills/lords-brand/SKILL.md."""
import json
import os
import sys

try:
    # Bytes + utf-8 explicitos: no Windows o stdin pode vir em cp1252 e quebrar com acento no caminho.
    data = json.loads(sys.stdin.buffer.read().decode("utf-8", errors="replace"))
except Exception:
    sys.exit(0)
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

path = (data.get("tool_input") or {}).get("file_path") or ""
name = os.path.basename(path).lower()
ext = os.path.splitext(name)[1]

# Arquivos da propria configuracao: sem lembrete.
if "/.claude/" in path.replace("\\", "/") or name in ("claude.md", "memory.md"):
    sys.exit(0)

norm_path = path.replace("\\", "/")
PAGE = (
    ext in (".html", ".htm", ".css", ".svg", ".tsx", ".jsx")
    or name.startswith(("build_", "gen_", "freeze_"))
    or (ext == ".ts" and ("/lib/" in norm_path or "/components/" in norm_path or "/app/" in norm_path))
)
if not PAGE:
    sys.exit(0)

msg = (
    "ROTEAMENTO DE SKILLS (gancho do projeto). Este arquivo faz parte do site The Lords Academy. "
    "Antes de alterar, invoque a skill responsavel com a ferramenta Skill, nao so leia:\n"
    "- sempre: lords-brand (marca, paleta B ciano, fontes, regras de texto)\n"
    "- secao ou pagina nova, direcao visual: frontend-design (+ impeccable)\n"
    "- cor, paleta, contraste, cor nova: better-colors\n"
    "- tamanho de letra, escala, quebra de texto: better-typography\n"
    "- espacamento, agrupamento, responsivo: better-layout\n"
    "- textos de interface, PT e EN: better-writing\n"
    "- polimento de componente, detalhe: emil-design-eng\n"
    "- animacao ou transicao nova: animate; varios elementos juntos: choreograph; travando: animation-performance\n"
    "- auditar movimento da pagina: improve-animations; tirar animacao: remove-animations\n"
    "- referencias de sites, benchmark, 'parece IA': design-taste-frontend (lords-brand vence em conflito)\n"
    "- estressar componente com dados ruins: break-ui; prototipo rapido: prototype\n"
    "- shadcn/ui, Tailwind, tema (stack React): shadcn + ui-styling; site React do zero: frontend-design-ultimate\n"
    "- ao fechar secao: verificacao visual com Playwright MCP (1440/768/375) + web-design-guidelines\n"
    "- teclado, foco, leitor de tela, reduzir movimento: better-accessibility\n"
    "- revisao antes de fechar uma secao: web-design-guidelines\n"
    "Se a tarefa mistura dois tipos, passe pelas duas. Depois diga ao usuario qual skill usou. "
    "Nunca travessao no texto."
)
print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "additionalContext": msg}}))
