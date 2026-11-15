"use client"

import * as React from "react"
import { ArrowDown, ArrowRight, Check, Languages, Pause, Play, Timer } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ExamCard } from "@/components/site/exam-card"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { setMotionPaused, useMotionPaused, usePrefersReducedMotion } from "@/lib/motion"
import { CERT_CODES, campaign, hero, heroChips } from "@/lib/content"

/**
 * Entrada do hero (choreograph): o título é o protagonista; o resto sobe menos e chega depois,
 * com intervalos que diminuem (0, 120, 160, 220ms). Decoração só aparece, sem mover.
 */
function enter(delayMs: number, y = 12, durMs = 600): React.CSSProperties {
  return { "--d": `${delayMs}ms`, "--enter-y": `${y}px`, "--enter-dur": `${durMs}ms` } as React.CSSProperties
}

/** Número que conta de 0 até o alvo ao carregar (desligado com reduzir movimento). */
function CountUp({ to, reduced }: { to: number; reduced: boolean }) {
  const [n, setN] = React.useState(to)
  React.useEffect(() => {
    if (reduced) return
    let raf = 0
    let start = 0
    const tick = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1000, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, reduced])
  return <>{n}</>
}

function CampaignRibbon() {
  const { t } = useLang()
  if (!campaign.active) return null
  const seg = (
    <span className="inline-flex items-center gap-[1.1rem] px-[0.6rem] font-display text-[1.1rem] leading-none font-extrabold tracking-[0.04em]">
      <b className="text-campaign-ink">{campaign.word}</b>
      <i className="text-[0.6rem] not-italic text-campaign-ink">◆</i>
      <b className="bg-campaign-ink px-[0.55rem] py-[0.22rem] tracking-[0.06em] text-campaign">{campaign.date}</b>
      <i className="text-[0.6rem] not-italic text-campaign-ink">◆</i>
    </span>
  )
  return (
    <>
      <div className="bf-ribbon" aria-hidden="true" data-enter="fade" style={enter(350, 0, 600)}>
        <div className="tape-run">
          {Array.from({ length: 10 }, (_, i) => (
            <React.Fragment key={i}>{seg}</React.Fragment>
          ))}
        </div>
      </div>
      <p className="sr-only">{t(campaign.srText)}</p>
    </>
  )
}

const CHIP_ICON = { check: Check, timer: Timer, lang: Languages }
/** Selos coloridos e levemente inclinados, como adesivos (verde = acerto, âmbar = tempo, neutro = idioma) */
const CHIP_LOOK = {
  check: "bg-success text-[#06210F] -rotate-3",
  timer: "bg-progress text-[#1A1200] rotate-2",
  lang: "border bg-card text-foreground rotate-3",
}
/** Lugar de cada selo: fora do cartão (acima ou abaixo), para nunca cobrir letras. Tempos diferentes de deriva. */
const CHIP_POS = [
  "min-[901px]:absolute min-[901px]:top-0 min-[901px]:-left-6",
  "min-[901px]:absolute min-[901px]:bottom-0 min-[901px]:left-10",
  "min-[901px]:absolute min-[901px]:bottom-0 min-[901px]:right-0 min-[1200px]:right-auto min-[1200px]:bottom-auto min-[1200px]:top-[64%] min-[1200px]:-left-[8.5rem]",
]
const CHIP_TIME = [
  { dur: "6s", d: "0s" },
  { dur: "7s", d: "-2s" },
  { dur: "5.5s", d: "-4s" },
]

function Chips() {
  const { t } = useLang()
  return (
    <ul className="mt-4 flex flex-wrap gap-2 min-[901px]:contents">
      {heroChips.map((c, i) => {
        const Icon = CHIP_ICON[c.icon]
        const { dur, d } = CHIP_TIME[i]
        return (
          <li
            key={c.icon}
            style={{ "--float-dur": dur, "--float-d": d } as React.CSSProperties}
            className={cn(
              "float-chip z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.84rem] font-semibold whitespace-nowrap shadow-[0_14px_34px_-12px_rgba(0,0,0,0.8)]",
              CHIP_POS[i],
              CHIP_LOOK[c.icon]
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            {t(c.label)}
          </li>
        )
      })}
    </ul>
  )
}

function Tape() {
  const { t } = useLang()
  return (
    <div className="relative mt-[clamp(2.5rem,5vw,4rem)] h-[160px] overflow-hidden" aria-hidden="true" data-enter="fade" style={enter(420, 0, 700)}>
      <div className="tape-band tape-band-a">
        <div className="tape-run">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>{hero.tapeA}</span>
          ))}
        </div>
      </div>
      <div className="tape-band tape-band-b">
        <div className="tape-run">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>{t(hero.tapeB)}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  const { t } = useLang()
  const reduced = usePrefersReducedMotion()
  const paused = useMotionPaused()
  const pausedRef = React.useRef(paused)
  React.useEffect(() => {
    pausedRef.current = paused
  }, [paused])
  const ref = React.useRef<HTMLElement>(null)

  // Home: o código gigante passa por todas as provas do catálogo.
  // Nas páginas de cada certificação o código fica fixo.
  React.useEffect(() => {
    const el = ref.current
    if (!el || reduced) return
    let i = 0
    let visible = true
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting))
    io.observe(el)
    const id = window.setInterval(() => {
      if (!visible || document.hidden || pausedRef.current) return
      i = (i + 1) % CERT_CODES.length
      el.style.setProperty("--cert-code", `"${CERT_CODES[i]}"`)
      el.classList.remove("cert-swap")
      void el.offsetWidth
      el.classList.add("cert-swap")
    }, 3600)
    return () => {
      window.clearInterval(id)
      io.disconnect()
    }
  }, [reduced])

  return (
    <section id="top" ref={ref} className="hero-bg relative overflow-hidden">
      <CampaignRibbon />

      <div className="container-site grid grid-cols-[1.15fr_0.85fr] items-center gap-14 pt-[clamp(3.5rem,8vw,6.5rem)] pb-[clamp(2.5rem,5vw,4rem)] max-[900px]:grid-cols-1 max-[900px]:pt-[4.5rem]">
        <div>
          <p data-enter="fade" style={enter(0, 0, 500)} className="inline-flex items-center gap-3 text-[0.95rem] text-muted-foreground">
            <span aria-hidden="true" className="h-px w-10 bg-primary" />
            {t(hero.eyebrow)}
          </p>
          <h1 data-enter style={enter(0, 16, 600)} className="mt-6 text-[clamp(2.75rem,6.2vw,6rem)] leading-[0.98] tracking-[-0.045em]">
            {t(hero.h1a)}{" "}
            <span className="relative inline-block pb-[0.12em] font-serif text-[1.04em] font-normal tracking-[-0.01em] text-primary italic">
              {t(hero.h1b)}
              {/* Sublinhado desenhado à mão; traça uma vez na entrada */}
              <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="hand-line absolute bottom-0 left-0 h-[0.12em] w-[70%] overflow-visible">
                <path d="M2 8 C 60 2, 120 11, 180 6 S 270 3, 298 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </span>
          </h1>
          <p data-enter style={enter(120, 10, 550)} className="mt-7 max-w-[44ch] text-[1.2rem] leading-relaxed text-muted-foreground">{t(hero.lede)}</p>
          <div data-enter style={enter(220, 8, 500)} className="mt-9 flex flex-wrap gap-4">
            <Button variant="brand" size="brand" nativeButton={false} render={<a href="#certificacoes" />} className="group/cta">
              {t(hero.ctaPrimary)}
              <ArrowRight data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
            </Button>
            <Button variant="brandGhost" size="brand" nativeButton={false} render={<a href="#como-funciona" />} className="group/cta">
              {t(hero.ctaGhost)}
              <ArrowDown data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-y-0.5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Cartão de admissão = tela de simulado de verdade (support, entra aos 160ms) */}
        <div data-enter style={enter(160, 14, 650)} className="relative min-[901px]:py-12">
          <ExamCard />
          <Chips />
        </div>
      </div>

      <div className="container-site">
        <div className="grid grid-cols-4 border-t max-[760px]:grid-cols-2">
          {hero.stats.map((s, i) => (
            <div
              key={i}
              className="group/stat border-r px-5 pt-[1.6rem] pb-[1.8rem] first:pl-0 last:border-r-0 max-[760px]:nth-2:border-r-0 max-[760px]:nth-3:pl-0 max-[760px]:nth-[-n+2]:border-b"
            >
              <div className="tabular font-display text-[clamp(2.3rem,4.6vw,3.7rem)] leading-none font-extrabold tracking-[-0.04em] transition-colors group-hover/stat:text-primary">
                <CountUp to={s.n} reduced={reduced} />
              </div>
              <div className="mt-[0.6rem] text-[0.95rem] leading-snug text-muted-foreground">
                {t(s.label)}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-2 pb-6">
          {!reduced ? (
            <button
              type="button"
              onClick={() => setMotionPaused(!paused)}
              aria-pressed={paused}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[0.72rem] tracking-[0.06em] text-muted-foreground uppercase transition-colors hover:text-foreground"
            >
              {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
              {t(paused ? hero.playMotion : hero.pauseMotion)}
            </button>
          ) : null}
        </div>
      </div>

      <Tape />
    </section>
  )
}
