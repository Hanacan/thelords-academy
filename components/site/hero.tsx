"use client"

import * as React from "react"
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useLang } from "@/lib/i18n"
import { setMotionPaused, useMotionPaused, usePrefersReducedMotion } from "@/lib/motion"
import { CERT_CODES, campaign, hero } from "@/lib/content"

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
      <div className="bf-ribbon" aria-hidden="true">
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

function Tape() {
  const { t } = useLang()
  return (
    <div className="relative mt-[clamp(2.5rem,5vw,4rem)] h-[160px] overflow-hidden" aria-hidden="true">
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

      <div className="container-site grid grid-cols-[1.15fr_0.85fr] items-center gap-14 pt-[clamp(3.5rem,8vw,6.5rem)] pb-[clamp(2.5rem,5vw,4rem)] max-[900px]:grid-cols-1">
        <div>
          <p className="eyebrow-cursor inline-flex items-center gap-2.5 font-mono text-[0.82rem] tracking-[0.1em] text-accent-2 uppercase">
            {t(hero.eyebrow)}
          </p>
          <h1 className="mt-[1.1rem] text-[clamp(2.1rem,4.3vw,3.45rem)] leading-[1.05] tracking-[-0.035em]">
            {t(hero.h1a)} <span className="hl">{t(hero.h1b)}</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-[1.15rem] text-muted-foreground">{t(hero.lede)}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button variant="brand" size="brand" nativeButton={false} render={<a href="#certificacoes" />} className="group/cta">
              {t(hero.ctaPrimary)}
              <ArrowRight data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
            </Button>
            <Button variant="brandGhost" size="brand" nativeButton={false} render={<a href="#modulos" />} className="group/cta">
              {t(hero.ctaGhost)}
              <ArrowDown data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-y-0.5" aria-hidden="true" />
            </Button>
          </div>
          <p className="mt-7 max-w-[52ch] font-mono text-[0.78rem] text-muted-foreground">{t(hero.trust)}</p>
        </div>

        {/* Cartão de admissão de exame (elemento-assinatura) */}
        <div className="ticket-corner cut-16 relative border bg-card shadow-[0_20px_50px_-25px_var(--shadow)]">
          <div className="flex items-center justify-between gap-4 bg-background px-6 py-[0.85rem] font-mono text-[0.68rem] tracking-[0.08em] text-muted-foreground uppercase">
            <span>{t(hero.ticket.stub)}</span>
            <span className="font-bold text-primary">{hero.ticket.serial}</span>
          </div>
          <div className="ticket-perf" aria-hidden="true" />
          <div className="p-6">
            <div className="flex items-end justify-between gap-4 border-b border-dashed pb-[1.1rem]">
              <span
                className="font-display text-[clamp(2.6rem,5vw,3.6rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-primary"
                aria-label={t(hero.ticket.bigLabel)}
              >
                {hero.ticket.big}
              </span>
              <span className="text-right font-mono text-[0.7rem] leading-[1.7] tracking-[0.08em] text-muted-foreground uppercase">
                {t(hero.ticket.meta1)}
                <br />
                {t(hero.ticket.meta2)}
              </span>
            </div>
            <div className="flex flex-col gap-[0.4rem] pt-[0.6rem]">
              {hero.ticket.steps.map((s) => (
                <a
                  key={s.n}
                  href={s.href}
                  className="hover-bar grid grid-cols-[2.2rem_1fr] items-start gap-[0.9rem] py-3 pr-[0.8rem] pl-4 no-underline transition-[transform,background-color] duration-200 hover:translate-x-[5px] hover:bg-muted focus-visible:translate-x-[5px] focus-visible:bg-muted"
                >
                  <span className="font-mono text-base font-bold text-primary">{s.n}</span>
                  <div>
                    <p className="font-display text-[1.05rem] leading-[1.1] font-extrabold tracking-[-0.03em]">{t(s.title)}</p>
                    <p className="mt-[0.3rem] text-[0.86rem] text-muted-foreground">{t(s.desc)}</p>
                  </div>
                </a>
              ))}
            </div>
            <div
              className="mt-[1.1rem] border bg-[color-mix(in_srgb,var(--background)_70%,black)] px-[0.9rem] py-[0.7rem] font-mono text-[0.78rem] text-success"
              aria-hidden="true"
            >
              <span className="text-primary">$</span> {hero.ticket.term} <span className="cursor-blink bg-success" />
            </div>
          </div>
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
              <div className="mt-[0.6rem] font-mono text-[0.72rem] leading-normal tracking-[0.08em] text-muted-foreground uppercase">
                {t(s.label)}
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-6">
          <p className="font-mono text-[0.72rem] text-muted-foreground">{t(hero.statsNote)}</p>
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
