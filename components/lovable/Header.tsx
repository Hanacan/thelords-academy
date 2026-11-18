"use client"

import { ArrowRight, ChevronDown, Menu, UserRound, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { CERTS } from "@/content/site"
import { useSite } from "@/lib/site-context"
import { cn } from "@/lib/cn-merge"

/*
 * Cabeçalho (revisto em 15/11/2026, pedido: "melhorar sem ficar sobrecarregado").
 * Menos itens com o mesmo peso: sem "Home" (a marca já volta ao topo), Certificações primeiro,
 * idioma como seletor PT | EN que mostra o idioma atual, Área do Cliente discreta e um único botão cheio.
 * Fundo em degradê no topo para o código que cai não passar por trás do menu; ponto na seção atual.
 */
const EASE_OUT = "ease-[cubic-bezier(0.23,1,0.32,1)]"
const SECTIONS = ["certificacoes", "como-funciona", "pacotes", "faq"] as const

/** Nome curto para o menu: sem o código entre parênteses ou no fim (o código aparece ao lado). */
const shortName = (name: string, code: string) =>
  name.replace(/\s*\(.*\)$/, "").replace(` ${code}`, "")

export function Wordmark({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex shrink-0 items-baseline gap-1.5 leading-none whitespace-nowrap",
        className
      )}
    >
      {/* Marca: "The Lords" reto em vermelho, "Academy" em itálico (pedido do usuário, 15/11/2026) */}
      <span className="font-display text-[1.2rem] font-bold tracking-[-0.02em] text-promo max-[380px]:text-[1.05rem]">
        {/* "T" e "L" 6,5% maiores para alcançar a altura do "h" e do "d" (mesmo ajuste do rodapé) */}
        <span className="text-[1.065em]">T</span>he <span className="text-[1.065em]">L</span>ords
      </span>
      <span className="font-serif-italic text-[1.4rem] text-muted-foreground transition-colors duration-200 group-hover:text-foreground max-[380px]:text-[1.2rem]">
        Academy
      </span>
    </a>
  )
}

export function PromoBar() {
  const { t } = useSite()
  return (
    <div className="relative z-50 bg-promo text-promo-foreground">
      <div className="container-fluid flex h-9 items-center justify-center gap-3 text-[0.8rem]">
        <span className="sr-only">{t.bf.sr}</span>
        <span aria-hidden className="flex items-center gap-3">
          <span className="font-display font-bold tracking-[0.04em] uppercase">
            {t.bf.label}
          </span>
          <span className="h-1 w-1 rounded-full bg-promo-foreground/70" />
          <span className="font-mono font-medium">{t.bf.date}</span>
        </span>
      </div>
    </div>
  )
}

function LangSwitch() {
  const { t, lang, toggleLang } = useSite()
  return (
    <div
      role="group"
      aria-label={t.nav.lang}
      className="flex rounded-[6px] border border-border p-0.5 font-mono text-[0.7rem]"
    >
      {(["pt", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          onClick={() => lang !== l && toggleLang()}
          className={cn(
            "rounded-[4px] px-2 py-1 transition-[background-color,color] duration-150 sm:px-2.5",
            lang === l
              ? "bg-surface-2 text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function Header() {
  const { t } = useSite()
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [certsOpen, setCertsOpen] = useState(false)
  const certsRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Cabeçalho que some ao rolar (pedido do usuário, 17/11/2026, ideia de um amigo dele):
  // fixo no começo da página; rolando para baixo, sobe e some; rolando para cima, aparece e some de novo
  // depois de um tempo parado; mouse no topo da tela traz de volta (e ao sair some); Tab no menu também.
  const [hidden, setHidden] = useState(false)
  const hideTimer = useRef<number | undefined>(undefined)
  const hoverRef = useRef(false)
  const focusRef = useRef(false)
  const menusRef = useRef(false)
  const TOP = 80 // até aqui é o "começo da página": o cabeçalho não some
  const canHide = () => window.scrollY > TOP && !hoverRef.current && !focusRef.current && !menusRef.current
  const scheduleHide = (ms: number) => {
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => {
      if (canHide()) setHidden(true)
    }, ms)
  }
  const show = () => {
    window.clearTimeout(hideTimer.current)
    setHidden(false)
  }

  // Realce que desliza entre os itens do menu sob o mouse. Mexe direto no estilo (sem re-render).
  // Na primeira aparição só acende no lugar; depois desliza de um item para o outro.
  const movePill = (target: HTMLElement) => {
    const pill = pillRef.current
    if (!pill) return
    pill.style.transitionProperty =
      pill.dataset.on === "1" ? "opacity, translate, width" : "opacity"
    pill.style.width = `${target.offsetWidth}px`
    pill.style.translate = `${target.offsetLeft}px 0`
    pill.dataset.on = "1"
    pill.style.opacity = "1"
  }
  const hidePill = () => {
    const pill = pillRef.current
    if (!pill) return
    pill.dataset.on = "0"
    pill.style.opacity = "0"
  }

  // Fundo do cabeçalho e seção atual, lidos na rolagem.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      // Linha de progresso da leitura na base da cápsula, como a barra de progresso do simulado.
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current)
        progressRef.current.style.scale = `${max > 0 ? Math.min(window.scrollY / max, 1) : 0} 1`
      const line = window.innerHeight * 0.35
      let current: string | null = null
      for (const id of SECTIONS) {
        const r = document.getElementById(id)?.getBoundingClientRect()
        if (r && r.top <= line && r.bottom > line) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Rolagem, mouse no topo e menus abertos decidem quando o cabeçalho aparece.
  useEffect(() => {
    const IDLE = 1800 // depois de rolar para cima, quanto tempo ele fica antes de sumir de novo
    const ZONE = 72 // faixa do topo da tela que chama o cabeçalho com o mouse
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const d = y - lastY
      lastY = y
      if (y <= TOP) return show()
      if (d > 2) {
        if (canHide()) {
          window.clearTimeout(hideTimer.current)
          setHidden(true)
        }
      } else if (d < -2) {
        setHidden(false)
        scheduleHide(IDLE)
      }
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const over = e.clientY <= ZONE || !!headerRef.current?.contains(e.target as Node)
      if (over && !hoverRef.current) {
        hoverRef.current = true
        show()
      } else if (!over && hoverRef.current) {
        hoverRef.current = false
        scheduleHide(300)
      }
    }
    if (window.scrollY > TOP) scheduleHide(IDLE)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("pointermove", onMove)
      window.clearTimeout(hideTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Com um menu aberto, o cabeçalho fica (ele já está visível, porque o menu foi aberto nele).
  useEffect(() => {
    menusRef.current = open || certsOpen
    if (open || certsOpen) window.clearTimeout(hideTimer.current)
    else if (window.scrollY > TOP) scheduleHide(1800)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, certsOpen])

  // Esc fecha os menus; clicar fora fecha a lista de certificações.
  useEffect(() => {
    if (!certsOpen && !open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCertsOpen(false)
        setOpen(false)
      }
    }
    const onDown = (e: PointerEvent) => {
      if (certsRef.current && !certsRef.current.contains(e.target as Node))
        setCertsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [certsOpen, open])

  const available = CERTS.filter((c) => c.status === "available")
  const soonCount = CERTS.length - available.length
  const links = [
    { id: "como-funciona", label: t.nav.how },
    { id: "pacotes", label: t.nav.packages },
    { id: "faq", label: t.nav.faq },
  ]

  const navItem = (isActive: boolean) =>
    cn(
      "relative flex items-center gap-1 rounded-[4px] px-3.5 py-2 text-[0.92rem] transition-colors duration-150",
      isActive
        ? "text-foreground"
        : "text-muted-foreground hover:text-foreground"
    )
  const activeDot = (isActive: boolean) => (
    <span
      aria-hidden
      className={cn(
        "absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary transition-[opacity,scale] duration-200",
        EASE_OUT,
        isActive ? "scale-100 opacity-100" : "scale-50 opacity-0"
      )}
    />
  )

  return (
    <header
      ref={headerRef}
      onFocus={(e) => {
        // Só o foco do teclado segura o cabeçalho; clique de mouse num link não.
        if ((e.target as Element).matches(":focus-visible")) {
          focusRef.current = true
          show()
        }
      }}
      onBlur={(e) => {
        if (!headerRef.current?.contains(e.relatedTarget as Node)) {
          focusRef.current = false
          scheduleHide(1800)
        }
      }}
      className={cn(
        "sticky top-0 z-40 py-1.5 transition-[translate,background-color] duration-300",
        EASE_OUT,
        hidden && "-translate-y-[130%]",
        open && "bg-chrome/95 backdrop-blur-xl"
      )}
    >
      {/* No topo: degradê que esconde o código que cai atrás do menu. Ao rolar ele some e entra a cápsula. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-[140%] bg-linear-to-b from-background via-background/75 to-transparent transition-opacity duration-300",
          scrolled || open ? "opacity-0" : "opacity-100"
        )}
      />
      <div className="container-fluid">
        <div className="relative isolate flex h-[4.5rem] items-center justify-between gap-3 sm:gap-6">
          {/* Painel sempre visível (pedido do usuário: cabeçalho separado das seções, com margem e moldura). Fundo grafite mais escuro que a página e canto 6px com colchetes (18/11/2026). Some só com o menu do celular aberto. */}
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute -inset-x-2 inset-y-2 -z-10 sm:-inset-x-4 rounded-[6px] border border-foreground/10 bg-chrome/92 shadow-[0_18px_40px_-22px_oklch(0_0_0/0.75)] backdrop-blur-xl transition-[opacity,scale] duration-300",
              EASE_OUT,
              !open
                ? "scale-100 opacity-100"
                : "scale-[0.98] opacity-0"
            )}
          >
            {/* Moldura Colchetes (escolha do usuário, 18/11/2026): mesmos cantos ciano dos painéis grandes. */}
            <span className="corner-marks block h-full w-full" />
            <span
              ref={progressRef}
              className="absolute inset-x-8 bottom-0 h-px origin-left bg-primary/85"
              style={{ scale: "0 1" }}
            />
          </span>
          <Wordmark />

          <nav
            className="relative hidden items-center gap-1 lg:flex"
            aria-label="Principal"
            onMouseLeave={hidePill}
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 rounded-[4px] bg-foreground/[0.07] opacity-0 duration-200 ease-[cubic-bezier(0.77,0,0.175,1)]"
            />
            <div
              ref={certsRef}
              className="relative"
              onMouseEnter={(e) => {
                setCertsOpen(true)
                movePill(e.currentTarget)
              }}
              onFocus={(e) => movePill(e.currentTarget)}
              onMouseLeave={() => setCertsOpen(false)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node))
                  setCertsOpen(false)
              }}
            >
              <button
                type="button"
                aria-expanded={certsOpen}
                aria-controls="menu-certificacoes"
                onClick={() => setCertsOpen((v) => !v)}
                className={navItem(active === "certificacoes")}
              >
                {t.nav.certs}
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-[rotate] duration-200",
                    certsOpen && "rotate-180"
                  )}
                />
                {activeDot(active === "certificacoes")}
              </button>
              <div
                id="menu-certificacoes"
                className={cn(
                  "absolute top-full left-0 w-[22rem] origin-top-left pt-2 transition-[opacity,scale,translate]",
                  EASE_OUT,
                  certsOpen
                    ? "visible translate-y-0 scale-100 opacity-100 duration-200"
                    : "pointer-events-none invisible -translate-y-1 scale-[0.97] opacity-0 duration-0"
                )}
              >
                <div className="overflow-hidden rounded-2xl border border-border-strong bg-popover p-1.5 shadow-2xl">
                  {available.map((c) => (
                    <a
                      key={c.code}
                      href={c.href}
                      onClick={() => setCertsOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors hover:bg-surface-2"
                    >
                      <span className="w-[4.5rem] shrink-0 font-mono text-[0.78rem] text-primary">
                        {c.code}
                      </span>
                      <span className="flex-1 text-[0.9rem] leading-snug">
                        {shortName(c.name, c.code)}
                      </span>
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-success"
                        aria-hidden
                      />
                      <span className="sr-only">{t.availableTag}</span>
                    </a>
                  ))}
                  <a
                    href="#certificacoes"
                    onClick={() => setCertsOpen(false)}
                    className="mt-1 flex items-center justify-between gap-3 border-t border-border px-3.5 pt-3 pb-2.5 text-[0.86rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="flex items-center gap-1.5">
                      {t.nav.allCerts}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span className="text-faint">
                      +{soonCount} {t.nav.soon}
                    </span>
                  </a>
                </div>
              </div>
            </div>
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                className={navItem(active === l.id)}
                aria-current={active === l.id ? "true" : undefined}
                onMouseEnter={(e) => movePill(e.currentTarget)}
                onFocus={(e) => movePill(e.currentTarget)}
                onBlur={hidePill}
              >
                {l.label}
                {activeDot(active === l.id)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LangSwitch />
            <span
              aria-hidden
              className="mx-1 hidden h-5 w-px bg-border md:block"
            />
            <a
              href="#"
              className="hidden items-center gap-1.5 rounded-[6px] px-3 py-2 text-[0.88rem] text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
            >
              <UserRound className="h-4 w-4" aria-hidden />
              {t.clientArea}
            </a>
            <a
              href="#certificacoes"
              className={cn(
                "hidden rounded-[6px] bg-foreground px-5 py-2.5 text-[0.9rem] font-medium text-background transition-[background-color,scale] duration-150 hover:bg-primary active:scale-[0.97] sm:inline-flex",
                EASE_OUT
              )}
            >
              {t.cta}
            </a>
            <button
              type="button"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="menu-celular"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-[6px] border border-border-strong transition-[scale] duration-150 active:scale-[0.95] lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="menu-celular"
        className={cn(
          "grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden",
          EASE_OUT,
          open ? "grid-rows-[1fr] border-t border-border" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0" inert={!open}>
          <nav
            className="container-fluid flex flex-col gap-1 py-6"
            aria-label="Menu"
          >
            {[{ id: "certificacoes", label: t.nav.certs }, ...links].map(
              (l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-2 font-display text-2xl font-semibold",
                    active === l.id && "text-primary"
                  )}
                >
                  {l.label}
                </a>
              )
            )}
            <div className="mt-2 flex flex-col gap-1 border-t border-border pt-4">
              {available.map((c) => (
                <a
                  key={c.code}
                  href={c.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-2 text-muted-foreground"
                >
                  <span className="w-[4.5rem] shrink-0 font-mono text-[0.78rem] text-primary">
                    {c.code}
                  </span>
                  <span className="flex-1">{shortName(c.name, c.code)}</span>
                  <span className="label-caps text-success">
                    {t.availableTag}
                  </span>
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-border-strong px-5 py-2.5 text-sm"
              >
                <UserRound className="h-4 w-4" aria-hidden />
                {t.clientArea}
              </a>
              <a
                href="#certificacoes"
                onClick={() => setOpen(false)}
                className="rounded-[6px] bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                {t.cta}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
