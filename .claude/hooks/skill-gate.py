# -*- coding: utf-8 -*-
"""Portao de skills do The Lords Academy (pedido do usuario, 17/11/2026).

UserPromptSubmit: lembra o portao a cada mensagem (escolher e invocar as skills antes de executar).
PreToolUse (Edit|Write|Bash): BLOQUEIA gravar arquivo do site quando, no turno atual, nenhuma skill de
design foi invocada, ou quando a lords-brand nao foi carregada desde o ultimo resumo de contexto.
Le o historico em transcript_path. Em qualquer erro inesperado, deixa passar (nunca trava o trabalho).
Catalogo e regras: .claude/skills/lords-brand/catalogo-skills.md
"""
import json
import os
import re
import sys

try:
    data = json.loads(sys.stdin.buffer.read().decode("utf-8", errors="replace"))
except Exception:
    sys.exit(0)
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

EVENT = data.get("hook_event_name") or ""
HERE = os.path.dirname(os.path.abspath(__file__))
SKILLS_DIR = os.path.join(os.path.dirname(HERE), "skills")
try:
    DESIGN_SKILLS = {d for d in os.listdir(SKILLS_DIR) if os.path.isdir(os.path.join(SKILLS_DIR, d))}
except Exception:
    DESIGN_SKILLS = set()
DESIGN_SKILLS |= {"frontend-design", "web-design-guidelines", "shadcn"}
# Ferramentas que nao contam como skill de design para liberar a edicao.
DESIGN_SKILLS -= {"browser-use", "valyu-best-practices", "supabase-postgres-best-practices"}

CATALOG = ".claude/skills/lords-brand/catalogo-skills.md"


def out(obj):
    print(json.dumps(obj, ensure_ascii=False))
    sys.exit(0)


# ---------------------------------------------------------------- UserPromptSubmit
if EVENT == "UserPromptSubmit":
    out({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit", "additionalContext": (
        "PORTAO DE SKILLS (gancho do projeto). Antes de executar: "
        "1) a tarefa toca o site (codigo, texto visivel, visual, animacao, acessibilidade)? Se nao, responda sem skill. "
        "2) Se toca: lords-brand carregada (neste turno ou desde o ultimo resumo); escolha a responsavel e o apoio "
        "pelo catalogo em " + CATALOG + "; uma responsavel por area tocada. "
        "3) Invoque-as com a ferramenta Skill ANTES de gravar qualquer arquivo do site (o gancho bloqueia sem isso). "
        "4) Abra a resposta com 'Skills: nome (motivo), ...'. "
        "Skills so do usuario (/prototype, /learn-taste, /review-animations): sugira o comando."
    )}})

if EVENT != "PreToolUse":
    sys.exit(0)

# ---------------------------------------------------------------- PreToolUse: o que e arquivo do site
tool = data.get("tool_name") or ""
ti = data.get("tool_input") or {}
SITE_DIRS = ("/components/", "/app/", "/content/", "/lib/", "/public/", "/hooks/")
SITE_EXT = (".html", ".htm", ".css", ".svg", ".tsx", ".jsx")


def is_site_path(p):
    n = p.replace("\\", "/")
    low = n.lower()
    name = os.path.basename(low)
    if "/.claude/" in low or "/memory/" in low or name in ("claude.md", "memory.md", "agents.md"):
        return False
    if name.endswith(SITE_EXT) or name.startswith(("build_", "gen_", "freeze_")):
        return True
    return low.endswith((".ts", ".js", ".mjs", ".json")) and "/lords-academy/" in low and any(d in low for d in SITE_DIRS)


if tool in ("Edit", "Write", "NotebookEdit"):
    target = ti.get("file_path") or ti.get("notebook_path") or ""
    if not is_site_path(target):
        sys.exit(0)
    what = os.path.basename(target)
elif tool == "Bash":
    cmd = ti.get("command") or ""
    if re.search(r"\bgit\s+(commit|log|diff|status|show|add|tag)\b", cmd) and not re.search(r"\bsed\s+-i|\btee\b", cmd):
        sys.exit(0)
    writes = re.search(
        r"\bsed\s+(-[a-zA-Z]*i|--in-place)|\bperl\s+-[a-zA-Z]*i|\btee\b|(^|[^0-9&>])>{1,2}\s*[^&\s/]|<<|"
        r"\b(cp|mv|rm|touch)\s|\bgit\s+(rm|mv|checkout|restore)\b|\.write_text\(|open\([^)]*['\"][wa]['\"]|"
        r"shadcn(@\S+)?\s+add|Set-Content|Out-File",
        cmd,
    )
    mentions = re.search(r"(components|app|content|lib|public)/|\.(tsx|jsx|css|html?|svg)\b", cmd)
    if not (writes and mentions):
        sys.exit(0)
    # Redirecionar so para arquivos temporarios nao conta.
    if not re.search(r"\bsed\s+(-[a-zA-Z]*i|--in-place)|\bperl\s+-[a-zA-Z]*i|\b(cp|mv|rm|touch)\s|\bgit\s+(rm|mv|checkout|restore)\b|"
                     r"\.write_text\(|open\(|shadcn|Set-Content|Out-File|<<", cmd) and re.search(
            r">{1,2}\s*(/tmp|/dev/null|\$TMP|.*scratchpad)", cmd):
        sys.exit(0)
    what = "comando que grava arquivos do site"
else:
    sys.exit(0)

# ---------------------------------------------------------------- Historico: skills deste turno
path = data.get("transcript_path") or ""
try:
    with open(path, encoding="utf-8", errors="replace") as f:
        lines = f.read().splitlines()
except Exception:
    sys.exit(0)  # sem historico legivel: nao trava


def user_prompt_text(d):
    """Texto de uma mensagem real do usuario, ou None se for resultado de ferramenta, injecao ou resumo."""
    if d.get("type") != "user" or d.get("isMeta"):
        return None
    c = (d.get("message") or {}).get("content")
    if isinstance(c, str):
        return c
    if isinstance(c, list):
        if any(isinstance(b, dict) and b.get("type") == "tool_result" for b in c):
            return None
        return " ".join(b.get("text", "") for b in c if isinstance(b, dict) and b.get("type") == "text")
    return None


turn_skills, brand_since_summary, seen_turn_start = [], False, False
for raw in reversed(lines):
    try:
        d = json.loads(raw)
    except Exception:
        continue
    if d.get("type") == "user" and d.get("isCompactSummary"):
        break  # antes do resumo, nada mais vale
    if d.get("type") == "assistant":
        for b in (d.get("message") or {}).get("content") or []:
            if isinstance(b, dict) and b.get("type") == "tool_use" and b.get("name") == "Skill":
                s = str((b.get("input") or {}).get("skill") or "").split(":")[-1].strip()
                if s == "lords-brand":
                    brand_since_summary = True
                if not seen_turn_start:
                    turn_skills.append(s)
        continue
    txt = user_prompt_text(d)
    if txt is None:
        continue
    m = re.findall(r"<command-name>/?([\w:-]+)</command-name>", txt)
    for s in m:
        s = s.split(":")[-1]
        if s == "lords-brand":
            brand_since_summary = True
        if not seen_turn_start:
            turn_skills.append(s)
    if not seen_turn_start and not txt.lstrip().startswith("<"):
        seen_turn_start = True  # mensagem real do usuario: inicio do turno atual

design_now = [s for s in turn_skills if s in DESIGN_SKILLS and s != "lords-brand"]
if design_now and brand_since_summary:
    sys.exit(0)

missing = []
if not brand_since_summary:
    missing.append("lords-brand (nao carregada desde o ultimo resumo de contexto)")
if not design_now:
    missing.append("a skill responsavel pelo tipo de tarefa (nenhuma invocada neste turno)")
reason = (
    "PORTAO DE SKILLS: bloqueado gravar " + what + ". Falta invocar com a ferramenta Skill: " + "; ".join(missing) + ". "
    "Escolha pelo catalogo " + CATALOG + ": cor better-colors; letra better-typography; espaco/responsivo better-layout; "
    "texto better-writing; secao nova frontend-design (+impeccable); polimento emil-design-eng; animacao animate/choreograph; "
    "shadcn shadcn+ui-styling; React/Next vercel-react-best-practices; acessibilidade better-accessibility; "
    "revisao web-design-guidelines. Depois repita a acao e diga ao usuario quais skills usou."
)
out({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny", "permissionDecisionReason": reason}})
