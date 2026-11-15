"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { compare, packages, type TierId } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Packages() {
  const { t } = useLang()
  const [tierId, setTierId] = React.useState<TierId>("e")
  const tier = packages.tiers.find((x) => x.id === tierId)!

  return (
    <Section id="pacotes">
      <div className="container-site">
        <SectionHead eyebrow={packages.eyebrow} title={packages.h2} lede={packages.lede} />

        <ToggleGroup
          aria-label={t(packages.ariaTabs)}
          variant="segment"
          size="segment"
          spacing={0}
          value={[tierId]}
          onValueChange={(v: unknown[]) => v.length && setTierId(String(v[v.length - 1]) as TierId)}
          className="mt-gap-block flex-wrap rounded-none border"
        >
          {packages.tiers.map((x) => (
            <ToggleGroupItem
              key={x.id}
              value={x.id}
              aria-controls="pack-panel"
              className="not-first:border-l group-data-[spacing=0]/toggle-group:px-6"
            >
              {t(x.name)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <div
          id="pack-panel"
          className="cut-20 mt-8 grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-[clamp(2rem,5vw,4rem)] border bg-card p-[clamp(1.75rem,4vw,3rem)] max-[860px]:grid-cols-1"
        >
          <div>
            <div
              aria-live="polite"
              className="text-outline-primary font-display text-[clamp(2.6rem,6.2vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance wrap-anywhere"
            >
              <span key={tierId} className="enter-swap block">
                {t(tier.name)}
              </span>
            </div>
            <p key={tierId} className="enter-panel mt-5 max-w-[34ch] text-muted-foreground">
              {t(tier.sub)}
            </p>
          </div>
          <ul className="flex flex-col gap-4">
            {packages.features.map((f, i) => {
              const on = tier.inc[i]
              return (
                <li
                  key={f.pt}
                  className={cn(
                    "flex items-start gap-[0.9rem] text-[0.95rem] transition-[opacity,color] duration-200",
                    !on && "text-muted-foreground opacity-[0.68]"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-[0.1rem] grid size-[1.4rem] shrink-0 place-items-center border transition-[background-color,border-color] duration-200",
                      on && "border-success bg-success text-[#06210F]"
                    )}
                  >
                    {on ? <Check className="size-3.5" strokeWidth={3} /> : null}
                  </span>
                  <span>{t(f)}</span>
                  <span className="sr-only">{t(on ? packages.included : packages.notIncluded)}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Comparativo enxuto: tres diferenças, antigo apagado e o nosso em destaque */}
        <dl className="mt-card-gap grid grid-cols-3 gap-card-gap max-[860px]:grid-cols-1">
          {compare.rows.slice(0, 3).map((r) => (
            <div key={r.k.pt} className="border-t pt-4">
              <dt className="font-mono text-[0.7rem] tracking-[0.08em] text-accent-2 uppercase">{t(r.k)}</dt>
              <dd className="mt-2 text-[0.9rem] text-muted-foreground line-through decoration-muted-foreground/50">
                <span className="sr-only">{t(compare.thOld)}: </span>
                {t(r.old)}
              </dd>
              <dd className="mt-1 text-[0.98rem]">
                <span className="sr-only">{t(compare.thNew)}: </span>
                {t(r.neu)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
