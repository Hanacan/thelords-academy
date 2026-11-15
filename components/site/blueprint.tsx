"use client"

import * as React from "react"

import { useLang } from "@/lib/i18n"
import { modules } from "@/lib/content"
import { cn } from "@/lib/utils"

/** Atrasos que encurtam (choreograph): as barras chegam como uma onda, não como fila. */
const DELAYS = [0, 90, 160, 210, 240]

/**
 * Mapa da prova: peso oficial de cada domínio numa barra proporcional.
 * Momento único da página (explicação): as barras crescem uma vez ao aparecer.
 * Os números não se mexem, porque são o que a pessoa lê. Sem JS ou com reduzir movimento, tudo já cheio.
 */
export function Blueprint() {
  const { t } = useLang()
  const bp = modules.blueprint
  const top = Math.max(...bp.domains.map((d) => d.w))
  const ref = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    el.dataset.armed = ""
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.dataset.inview = ""
          io.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <figure ref={ref} data-blueprint className="mt-gap-block">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-mono text-[0.74rem] tracking-[0.08em] text-accent-2 uppercase">{t(bp.label)}</span>
        <span className="text-[0.85rem] text-muted-foreground">{t(bp.source)}</span>
      </figcaption>

      <ol
        className="mt-4 grid border-y max-[719px]:-mx-3 min-[720px]:grid-cols-(--bp-cols)"
        style={{ "--bp-cols": bp.domains.map((d) => `minmax(0,${d.w}fr)`).join(" ") } as React.CSSProperties}
      >
        {bp.domains.map((d, i) => {
          const isTop = d.w === top
          return (
            <li
              key={d.n}
              style={{ "--bp-d": `${DELAYS[i] ?? 240}ms`, "--bp-w": d.w / top } as React.CSSProperties}
              className={cn(
                "relative grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-2 py-4",
                "max-[719px]:px-3 max-[719px]:not-first:border-t",
                "min-[720px]:flex min-[720px]:flex-col min-[720px]:items-start min-[720px]:gap-2 min-[720px]:px-4 min-[720px]:pt-6 min-[720px]:pb-5 min-[720px]:not-first:border-l",
                isTop && "bg-primary/[0.06]"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "bp-bar col-span-2 col-start-2 row-start-2 h-1.5 w-[calc(var(--bp-w)*100%)] origin-left",
                  "min-[720px]:absolute min-[720px]:inset-x-0 min-[720px]:top-0 min-[720px]:h-1 min-[720px]:w-auto",
                  isTop ? "bg-primary" : "bg-primary/45"
                )}
              />
              <span className="col-start-1 row-start-1 font-mono text-[0.74rem] text-muted-foreground">{d.n}</span>
              <span
                className={cn(
                  "tabular col-start-3 row-start-1 font-display text-[1.6rem] leading-none font-extrabold tracking-[-0.03em] min-[720px]:text-[clamp(1.7rem,3vw,2.6rem)]",
                  isTop && "text-primary"
                )}
              >
                {d.w}%
              </span>
              <span className="col-start-2 row-start-1 text-[0.86rem] leading-snug text-muted-foreground min-[720px]:text-[0.82rem]">
                {t(d.name)}
              </span>
            </li>
          )
        })}
      </ol>

      <p className="mt-4 font-mono text-[0.78rem] tracking-[0.02em] text-muted-foreground">{t(bp.focus)}</p>
    </figure>
  )
}
