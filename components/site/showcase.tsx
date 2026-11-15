"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { Tabs, TabsContent, TabsIndicator, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Section } from "@/components/site/section"
import { LeadTerminal, Vis } from "@/components/site/pbqs"
import { useLang, type Bi } from "@/lib/i18n"
import { languages, modules, pbqs, showcase } from "@/lib/content"
import { cn } from "@/lib/utils"

type Lang = "pt" | "en"

/** Moldura de tela do produto: luz que segue o mouse (só com mouse de verdade) e alternador de idioma próprio. */
function Screen({
  title,
  lang,
  onLang,
  children,
}: {
  title: string
  lang: Lang
  onLang: (l: Lang) => void
  children: React.ReactNode
}) {
  const { t } = useLang()
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
  }
  return (
    <div onPointerMove={onMove} className="spotlight ticket-corner cut-16 relative border bg-card shadow-[0_30px_60px_-30px_var(--shadow)]">
      <div className="flex items-center justify-between gap-4 border-b bg-background px-5 py-3 font-mono text-[0.68rem] tracking-[0.08em] text-muted-foreground uppercase">
        <span className="truncate">{title}</span>
        <div role="group" aria-label={t(showcase.langLabel)} className="flex shrink-0 border">
          {(["pt", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => onLang(l)}
              className="min-h-8 px-2.5 transition-[color,background-color,scale] active:scale-[0.97] aria-pressed:bg-primary aria-pressed:font-bold aria-pressed:text-primary-foreground max-sm:min-h-11"
            >
              {l === "pt" ? "PT-BR" : "EN-US"}
            </button>
          ))}
        </div>
      </div>
      <div className="relative p-[clamp(1.1rem,2.5vw,1.75rem)]">{children}</div>
    </div>
  )
}

function ResumoScreen({ lang }: { lang: Lang }) {
  const m = modules.resumoMock
  const doms = modules.blueprint.domains
  const tt = (b: Bi) => b[lang]
  return (
    <div lang={lang === "pt" ? "pt-BR" : "en-US"} className="grid grid-cols-[minmax(0,13rem)_minmax(0,1fr)] gap-6 max-[640px]:grid-cols-1">
      <ol className="flex flex-col gap-1 font-mono text-[0.74rem]" aria-label={tt(showcase.progressLabel)}>
        {doms.map((d, i) => (
          <li
            key={d.n}
            className={cn(
              "flex items-center gap-2 border-l-2 border-transparent px-2 py-1.5 text-muted-foreground",
              i === m.active && "border-primary bg-primary/[0.07] text-foreground"
            )}
          >
            <span className={cn("grid size-4 shrink-0 place-items-center border", i < m.active && "border-progress bg-progress text-[#1A1200]")}>
              {i < m.active ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : null}
            </span>
            <span className="truncate">
              {d.n} {tt(d.short)}
            </span>
          </li>
        ))}
      </ol>
      <article key={lang} className="enter-panel">
        <h4 className="text-[1.25rem]">{tt(m.h4)}</h4>
        <p className="mt-3 max-w-[52ch] text-muted-foreground">{tt(m.p)}</p>
        <div className="mt-5 h-1.5 bg-muted">
          <div className="h-full w-[38%] bg-progress" />
        </div>
        <p className="mt-2 font-mono text-[0.7rem] tracking-[0.06em] text-muted-foreground uppercase">{tt(showcase.progressLabel)}: 38%</p>
      </article>
    </div>
  )
}

function SimuladoScreen({ lang }: { lang: Lang }) {
  const panel = languages.panels[lang === "pt" ? 0 : 1]
  const tt = (b: Bi) => b[lang]
  const [picked, setPicked] = React.useState<number | null>(null)
  return (
    <div lang={panel.lang}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[0.72rem] tracking-[0.08em] whitespace-nowrap uppercase">
        <span className="text-muted-foreground">{tt(showcase.question)}</span>
        <span className="text-muted-foreground">
          {tt(showcase.timeLeft)} <b className="tabular text-primary">42:18</b>
        </span>
      </div>
      <div className="mt-3 h-1.5 bg-muted">
        <div className="h-full bg-progress" style={{ width: `${(51 / 78) * 100}%` }} />
      </div>
      <p key={lang} className="enter-panel mt-5 max-w-[56ch] text-[1.08rem]">
        {panel.q}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 max-[640px]:grid-cols-1">
        {panel.opts.map((o, i) => (
          <button
            key={o}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-[3px] border px-4 py-2.5 text-left text-[0.93rem] transition-[border-color,background-color,scale] hover:border-accent-2 active:scale-[0.99]",
              picked === i && "border-primary bg-primary/10"
            )}
          >
            <span className="font-mono text-muted-foreground">{String.fromCharCode(65 + i)}</span>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function PbqScreen() {
  const { t } = useLang()
  return (
    <div>
      <LeadTerminal />
      <ul className="mt-4 grid grid-cols-3 gap-3 max-[640px]:grid-cols-1">
        {pbqs.cards.slice(1).map((c) => (
          <li key={c.kind} className="border bg-background p-2">
            <Vis kind={c.kind} />
            <p className="mt-2 px-1 font-mono text-[0.7rem] tracking-[0.06em] uppercase">{t(c.h3)}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Como funciona: o produto grande, uma frase por aba. Junta módulos, PBQs e idiomas. */
export function Showcase() {
  const { t, lang: siteLang } = useLang()
  const [lang, setLang] = React.useState<Lang | null>(null)
  const screenLang: Lang = lang ?? siteLang

  return (
    <Section id="como-funciona">
      <div className="container-site">
        <h2 className="mt-gap-in max-w-[20ch] text-[clamp(2rem,3.4vw,2.8rem)]">{t(showcase.h2)}</h2>
        <Tabs defaultValue="resumos" className="mt-8">
          <TabsList variant="line" className="relative w-full justify-start gap-2 rounded-none border-b p-0 group-data-horizontal/tabs:h-auto max-[420px]:gap-0">
            {showcase.tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="h-auto flex-none rounded-none px-[1.1rem] py-[0.9rem] font-mono text-[0.85rem] tracking-[0.03em] uppercase after:hidden max-[420px]:px-3 max-[420px]:text-[0.78rem]"
              >
                {t(tab.label)}
              </TabsTrigger>
            ))}
            <TabsIndicator className="bottom-[-1px] bg-primary" />
          </TabsList>
          {showcase.tabs.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              className="grid grid-cols-[minmax(0,0.55fr)_minmax(0,1.6fr)] items-center gap-[clamp(1.5rem,4vw,3.5rem)] pt-8 text-base max-[900px]:grid-cols-1"
            >
              <p className="max-w-[28ch] font-display text-[clamp(1.25rem,1.9vw,1.6rem)] leading-snug font-bold tracking-[-0.02em] max-[900px]:max-w-none">
                {t(tab.line)}
              </p>
              <Screen title={`${t(tab.label)} · Security+ SY0-701`} lang={screenLang} onLang={setLang}>
                {tab.id === "resumos" ? <ResumoScreen lang={screenLang} /> : null}
                {tab.id === "simulados" ? <SimuladoScreen lang={screenLang} /> : null}
                {tab.id === "pbqs" ? <PbqScreen /> : null}
              </Screen>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Section>
  )
}
