"use client"

import * as React from "react"
import { ArrowRight, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { CERTS, CERT_GROUPS, PROVIDERS, catalog, type Cert } from "@/lib/content"
import { cn } from "@/lib/utils"

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")

function CertCard({ c }: { c: Cert }) {
  const { t } = useLang()
  const available = c.status === "available"
  return (
    <article
      className={cn(
        "enter-swap flex flex-col items-start rounded-[3px] border p-[1.6rem] transition-[translate,border-color] duration-200 hover:-translate-y-[3px]",
        available ? "border-primary bg-card" : "border-dashed opacity-90 hover:border-accent-2"
      )}
    >
      <span
        className={cn(
          "rounded-[3px] border px-2 py-[0.2rem] font-mono text-[0.7rem] tracking-[0.06em] uppercase",
          available ? "border-success text-success" : "text-muted-foreground"
        )}
      >
        {t(available ? catalog.tagAvailable : catalog.tagSoon)}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "mt-4 font-display text-[1.9rem] leading-none font-extrabold tracking-[-0.03em]",
          available ? "text-primary" : "text-outline-muted"
        )}
      >
        {c.code}
      </span>
      <h3 className="mt-3 text-base">{c.name}</h3>
      <p className="mt-[0.4rem] mb-4 text-[0.85rem] text-muted-foreground">{t(c.desc)}</p>
      {available && c.href ? (
        <Button variant="brand" size="brandSm" nativeButton={false} render={<a href={c.href} />} className="group/cta mt-auto">
          {t(catalog.cardCta)}
          <ArrowRight data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-x-1" aria-hidden="true" />
        </Button>
      ) : null}
    </article>
  )
}

export function Catalog() {
  const { t } = useLang()
  const [q, setQ] = React.useState("")
  const [prov, setProv] = React.useState<string>("all")
  const [status, setStatus] = React.useState<string>("all")

  const nq = norm(q.trim())
  const visible = CERTS.filter(
    (c) =>
      (!nq || norm(`${c.code} ${c.name} ${c.provider}`).includes(nq)) &&
      (prov === "all" || c.provider === prov) &&
      (status === "all" || c.status === status)
  )
  const clear = () => {
    setQ("")
    setProv("all")
    setStatus("all")
  }
  const pick = (set: (v: string) => void) => (v: unknown[]) => {
    if (v.length) set(String(v[v.length - 1]))
  }

  return (
    <Section id="certificacoes" className="bg-card">
      <div className="container-site">
        <SectionHead eyebrow={catalog.eyebrow} title={catalog.h2} lede={catalog.lede} titleClass="max-w-none" />

        <div className="mt-gap-block grid gap-6">
          <div className="flex flex-wrap items-end gap-x-10 gap-y-6">
            <label className="relative max-w-[30rem] flex-[1_1_20rem] text-muted-foreground">
              <span className="sr-only">{t(catalog.searchLabel)}</span>
              <Search className="pointer-events-none absolute top-1/2 left-[0.95rem] size-[18px] -translate-y-1/2" aria-hidden="true" />
              <Input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={catalog.searchPlaceholder}
                autoComplete="off"
                spellCheck={false}
                className="h-auto rounded-none border-l-[3px] bg-background py-[0.9rem] pr-4 pl-[2.7rem] font-mono text-[0.9rem] tracking-[0.03em] text-foreground focus-visible:border-primary md:text-[0.9rem] dark:bg-background"
              />
            </label>

            <div className="grid gap-[0.6rem]">
              <span className="font-mono text-[0.7rem] tracking-[0.1em] text-muted-foreground uppercase">{t(catalog.providerLabel)}</span>
              <ToggleGroup
                aria-label={t(catalog.providerLabel)}
                variant="chip"
                size="chip"
                value={[prov]}
                onValueChange={pick(setProv)}
                className="flex-wrap"
              >
                <ToggleGroupItem value="all">{t(catalog.all)}</ToggleGroupItem>
                {PROVIDERS.map((p) => (
                  <ToggleGroupItem key={p} value={p}>
                    {p}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>

            <div className="grid gap-[0.6rem]">
              <span className="font-mono text-[0.7rem] tracking-[0.1em] text-muted-foreground uppercase">{t(catalog.statusLabel)}</span>
              <ToggleGroup
                aria-label={t(catalog.statusLabel)}
                variant="chip"
                size="chip"
                value={[status]}
                onValueChange={pick(setStatus)}
                className="flex-wrap"
              >
                <ToggleGroupItem value="all">{t(catalog.all)}</ToggleGroupItem>
                <ToggleGroupItem value="available">{t(catalog.availableFilter)}</ToggleGroupItem>
                <ToggleGroupItem value="soon">{t(catalog.soonFilter)}</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="font-mono text-[0.8rem] tracking-[0.04em] text-muted-foreground" aria-live="polite">
              <b className="font-bold text-primary">{visible.length}</b> {t(catalog.countOf)} {CERTS.length} {t(catalog.countNoun)}
            </p>
            <div className="flex flex-wrap gap-7 font-mono text-[0.74rem] tracking-[0.06em] text-muted-foreground uppercase">
              <span className="inline-flex items-center gap-[0.55rem]">
                <i className="inline-block size-[11px] border border-primary bg-primary" aria-hidden="true" />
                {t(catalog.legendAvailable)}
              </span>
              <span className="inline-flex items-center gap-[0.55rem]">
                <i className="inline-block size-[11px] border border-dashed border-primary" aria-hidden="true" />
                {t(catalog.legendSoon)}
              </span>
            </div>
          </div>
        </div>

        {CERT_GROUPS.map((g) => {
          const items = visible.filter((c) => c.group === g.id)
          if (!items.length) return null
          return (
            <div key={g.id}>
              <div className="mt-[clamp(3rem,5vw,4rem)] flex items-center gap-4 font-mono text-[0.78rem] tracking-[0.1em] text-accent-2 uppercase after:h-px after:flex-1 after:bg-border">
                {t(g.label)}
              </div>
              <div className="mt-5 grid grid-cols-3 gap-card-gap max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
                {items.map((c) => (
                  <CertCard key={c.code} c={c} />
                ))}
              </div>
            </div>
          )
        })}

        {visible.length === 0 ? (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border border-dashed p-8 text-muted-foreground">
            <p>{t(catalog.empty)}</p>
            <Button variant="brandGhost" size="brandSm" onClick={clear}>
              {t(catalog.clear)}
            </Button>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
