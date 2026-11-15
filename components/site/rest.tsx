"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Plus } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Eyebrow, Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { useMotionPaused } from "@/lib/motion"
import { CERTS, catalog, compare, cta, faq, footer, testimonials } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Compare() {
  const { t } = useLang()
  return (
    <Section id="comparativo" className="bg-card">
      <div className="container-site">
        <SectionHead title={compare.h2} lede={compare.lede} />
        <div className="mt-gap-block overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="font-mono text-[0.75rem] tracking-[0.05em] text-muted-foreground uppercase">
                <th className="border-b px-4 py-[0.9rem] text-left font-normal">
                  <span className="sr-only">Item</span>
                </th>
                <th className="border-b px-4 py-[0.9rem] text-left font-normal">{t(compare.thOld)}</th>
                <th className="border-b px-4 py-[0.9rem] text-left font-normal">{t(compare.thNew)}</th>
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((r) => (
                <tr key={r.k.pt}>
                  <th scope="row" className="border-b px-4 py-[0.9rem] text-left align-top font-mono text-[0.85rem] font-normal whitespace-nowrap text-muted-foreground">
                    {t(r.k)}
                  </th>
                  <td className="border-b px-4 py-[0.9rem] align-top text-muted-foreground">{t(r.old)}</td>
                  <td className="border-b px-4 py-[0.9rem] align-top">{t(r.neu)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}

export function Testimonials() {
  const { t } = useLang()
  const track = React.useRef<HTMLDivElement>(null)
  const [idx, setIdx] = React.useState(0)
  const n = testimonials.items.length

  const current = React.useCallback(() => {
    const el = track.current
    if (!el) return 0
    let best = 0
    let min = Infinity
    ;(Array.from(el.children) as HTMLElement[]).forEach((c, i) => {
      const d = Math.abs(c.offsetLeft - el.offsetLeft - el.scrollLeft)
      if (d < min) {
        min = d
        best = i
      }
    })
    return best
  }, [])
  const go = React.useCallback((i: number) => {
    const el = track.current
    const c = (Array.from(el?.children ?? []) as HTMLElement[])[i]
    if (!el || !c) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: c.offsetLeft - el.offsetLeft, behavior: reduce ? "auto" : "smooth" })
  }, [])

  const paused = React.useRef(false)
  const motionPaused = useMotionPaused()
  const motionPausedRef = React.useRef(motionPaused)
  React.useEffect(() => {
    motionPausedRef.current = motionPaused
  }, [motionPaused])
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      if (!paused.current && !motionPausedRef.current) go((current() + 1) % n)
    }, 6000)
    return () => window.clearInterval(id)
  }, [go, current, n])

  return (
    <Section id="depoimentos">
      <div className="container-site">
        <Eyebrow>{t(testimonials.eyebrow)}</Eyebrow>
        <h2 className="mt-gap-in max-w-[26ch] text-[2.2rem]">{t(testimonials.h2)}</h2>
        <p className="mt-3 max-w-[60ch] font-mono text-[0.82rem] text-muted-foreground">{t(testimonials.note)}</p>

        <div
          className="relative mt-gap-block flex items-center gap-4"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          onFocus={() => (paused.current = true)}
          onBlur={() => (paused.current = false)}
        >
          <button
            type="button"
            aria-label={t(testimonials.prev)}
            onClick={() => go(Math.max(0, current() - 1))}
            className="flex size-[2.4rem] shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent-2 hover:text-accent-2 max-[640px]:hidden"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          {/* Folga vertical para o hover: overflow-x corta também no eixo Y */}
          <div
            ref={track}
            onScroll={() => setIdx(current())}
            className="no-scrollbar -my-2 -mb-5 flex min-w-0 flex-1 snap-x snap-mandatory gap-5 overflow-x-auto pt-2 pb-6"
          >
            {testimonials.items.map((it, i) => (
              <article
                key={i}
                className="flex-[0_0_min(420px,82vw)] snap-start rounded-xl border bg-card p-[1.6rem] transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-[3px] hover:border-primary hover:shadow-[0_16px_34px_-20px_var(--shadow)]"
              >
                <p className="text-[1.05rem] leading-relaxed">
                  <span className="font-display text-[1.5rem] leading-none text-primary" aria-hidden="true">
                    &ldquo;
                  </span>
                  {t(it.quote)}
                </p>
                <p className="mt-[1.1rem] font-mono text-[0.74rem] tracking-[0.02em] text-muted-foreground">{t(it.meta)}</p>
              </article>
            ))}
          </div>
          <button
            type="button"
            aria-label={t(testimonials.next)}
            onClick={() => go(Math.min(n - 1, current() + 1))}
            className="flex size-[2.4rem] shrink-0 items-center justify-center rounded-full border transition-colors hover:border-accent-2 hover:text-accent-2 max-[640px]:hidden"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2 flex justify-center">
          {testimonials.items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${t(testimonials.goTo)} ${i + 1}`}
              aria-current={i === idx}
              onClick={() => go(i)}
              className="group/dot grid size-11 place-items-center"
            >
              <span aria-hidden="true" className={cn("size-2 rounded-full transition-colors", i === idx ? "bg-primary" : "bg-border group-hover/dot:bg-muted-foreground")} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  )
}

export function Faq() {
  const { t } = useLang()
  return (
    <Section id="faq">
      {/* Duas colunas: o título fica parado enquanto as perguntas rolam (quebra o ritmo título em cima, conteúdo embaixo) */}
      <div className="container-site grid grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] items-start gap-[clamp(2rem,6vw,6rem)] max-[860px]:grid-cols-1">
        <div className="min-[861px]:sticky min-[861px]:top-28">
          <h2 className="mt-gap-in max-w-[12ch] text-[2.2rem] max-[860px]:max-w-none">{t(faq.h2)}</h2>
          <p className="mt-4 max-w-[34ch] text-muted-foreground">{t(faq.topics)}</p>
        </div>
        <Accordion className="border-t">
          {faq.items.map((it, i) => (
            <AccordionItem key={i} value={`q${i}`} className="border-b">
              <AccordionTrigger className="rounded-none py-[1.1rem] text-[1.02rem] font-normal hover:no-underline **:data-[slot=accordion-trigger-icon]:hidden">
                {t(it.q)}
                <Plus
                  className="ml-4 size-4 shrink-0 text-primary transition-transform duration-200 group-aria-expanded/accordion-trigger:rotate-45"
                  aria-hidden="true"
                />
              </AccordionTrigger>
              <AccordionContent className="max-w-[62ch] pb-[1.1rem] text-base text-muted-foreground">{t(it.a)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}

/**
 * Fecho: o catálogo inteiro em tipografia, como um quadro de embarque.
 * Disponível = ciano cheio e com link; em breve = contorno. A cor repete a legenda do catálogo.
 */
export function CtaBanner() {
  const { t } = useLang()
  return (
    <Section className="overflow-hidden bg-card" tag={false}>
      <div className="container-site">
        <ul aria-label={t(cta.listLabel)} className="flex flex-wrap items-baseline gap-x-[clamp(1.1rem,2.6vw,2.4rem)] gap-y-3">
          {CERTS.map((c) => {
            const available = c.status === "available" && c.href
            const code = "font-display text-[clamp(2.1rem,5.4vw,4.9rem)] leading-[1] font-extrabold tracking-[-0.015em] whitespace-nowrap"
            return (
              <li key={c.code}>
                {available ? (
                  <a
                    href={c.href}
                    className={cn(code, "text-primary no-underline decoration-[0.06em] underline-offset-[0.12em] transition-colors hover:text-foreground hover:underline")}
                  >
                    {c.code}
                    <span className="sr-only">
                      {" "}
                      {c.name}, {t(catalog.tagAvailable)}
                    </span>
                  </a>
                ) : (
                  <span className={cn(code, "text-outline-muted")}>
                    {c.code}
                    <span className="sr-only">
                      {" "}
                      {c.name}, {t(catalog.tagSoon)}
                    </span>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
        <div className="mt-[clamp(2.5rem,5vw,4rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-t pt-8">
          <h2 className="max-w-[26ch] text-[clamp(1.6rem,2.6vw,2.2rem)]">{t(cta.h2)}</h2>
          <Button variant="brand" size="brand" nativeButton={false} render={<a href="#certificacoes" />}>
            {t(cta.btn)}
          </Button>
        </div>
      </div>
    </Section>
  )
}

export function SiteFooter() {
  const { t } = useLang()
  return (
    <footer className="border-t py-10">
      <div className="container-site">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <a href="#top" className="inline-flex min-h-11 items-baseline gap-1.5 font-display text-[1.2rem] font-semibold tracking-[-0.02em] no-underline" aria-label="The Lords Academy">
            <span className="font-serif text-[1.15em] font-normal tracking-normal text-muted-foreground italic">The</span> Lords Academy
          </a>
          <nav className="flex flex-wrap gap-x-6 text-[0.85rem] text-muted-foreground" aria-label="Rodapé">
            {footer.links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center no-underline hover:text-foreground">
                {t(l.label)}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-7 max-w-[70ch] text-[0.76rem] text-muted-foreground">{t(footer.disclaimer)}</p>
      </div>
    </footer>
  )
}
