"use client"

import * as React from "react"
import { ArrowUpRight, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { CERTS, CERT_GROUPS, PROVIDERS, catalog, type Cert } from "@/lib/content"
import { cn } from "@/lib/utils"

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")

/** Linha do catálogo (como a cópia do Lovable): código grande, nome, status com ponto e ação. */
function CertCard({ c }: { c: Cert }) {
  const { t } = useLang()
  const available = c.status === "available"
  return (
    <li className="enter-swap grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)_auto] items-center gap-x-8 gap-y-2 border-b py-6 max-[720px]:grid-cols-[minmax(0,1fr)_auto]">
      <span
        aria-hidden="true"
        className={cn(
          "font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-bold tracking-[-0.04em] max-[720px]:col-span-2",
          available ? "text-foreground" : "text-outline-muted"
        )}
      >
        {c.code}
      </span>
      <h4 className={cn("text-[1.02rem] font-medium tracking-normal", available ? "text-foreground" : "text-muted-foreground")}>{c.name}</h4>
      <div className="flex items-center justify-end gap-5">
        <span className={cn("inline-flex items-center gap-2 text-[0.9rem] whitespace-nowrap", available ? "text-success" : "text-muted-foreground")}>
          <span aria-hidden="true" className={cn("size-2 rounded-full", available ? "bg-success" : "border border-muted-foreground")} />
          {t(available ? catalog.tagAvailable : catalog.tagSoon)}
        </span>
        {available && c.href ? (
          <Button variant="brand" size="brandSm" nativeButton={false} render={<a href={c.href} />} className="group/cta max-[560px]:hidden">
            {t(catalog.cardCta)}
            <ArrowUpRight data-icon="inline-end" className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" aria-hidden="true" />
          </Button>
        ) : null}
      </div>
    </li>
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
        <SectionHead eyebrow={catalog.eyebrow} title={catalog.h2} titleClass="max-w-none" />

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
              <span className="text-[0.88rem] font-medium text-muted-foreground">{t(catalog.providerLabel)}</span>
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
              <span className="text-[0.88rem] font-medium text-muted-foreground">{t(catalog.statusLabel)}</span>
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
            <div className="flex flex-wrap gap-7 text-[0.88rem] text-muted-foreground">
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
              <h3 className="mt-[clamp(3rem,5vw,4.5rem)] border-b pb-4 font-serif text-[clamp(1.6rem,2.4vw,2rem)] font-normal tracking-normal italic">{t(g.label)}</h3>
              <ul>
                {items.map((c) => (
                  <CertCard key={c.code} c={c} />
                ))}
              </ul>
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
