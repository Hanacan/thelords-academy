"use client"

import { Tabs, TabsContent, TabsIndicator, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Section, SectionHead } from "@/components/site/section"
import { Blueprint } from "@/components/site/blueprint"
import { useLang } from "@/lib/i18n"
import { modules } from "@/lib/content"
import { cn } from "@/lib/utils"

function Mock({ id }: { id: string }) {
  const { t } = useLang()
  if (id === "resumos") {
    const m = modules.resumoMock
    return (
      <div className="grid grid-cols-[8rem_1fr] gap-4 text-[0.85rem]">
        <nav className="flex flex-col gap-2 font-mono text-[0.72rem] text-muted-foreground" aria-hidden="true">
          {m.nav.map((n, i) => (
            <span key={n} className={cn(i === m.active && "text-primary")}>
              {n}
            </span>
          ))}
        </nav>
        <article>
          <h4 className="mb-2 text-base">{t(m.h4)}</h4>
          <p className="text-muted-foreground">{t(m.p)}</p>
        </article>
      </div>
    )
  }
  if (id === "simulados") {
    return (
      <div>
        {modules.simMock.map((r, i) => (
          <div
            key={i}
            className="tabular flex justify-between border-b py-[0.6rem] font-mono text-[0.82rem] text-muted-foreground last:border-b-0"
          >
            <span>{t(r.k)}</span>
            <span>{typeof r.v === "string" ? r.v : t(r.v)}</span>
          </div>
        ))}
      </div>
    )
  }
  const term = modules.terminal
  return (
    <div className="overflow-x-auto rounded-[3px] bg-background p-4 font-mono text-[0.82rem] leading-[1.7]">
      <div>
        <span className="text-accent-2">{term.prompt}</span> {term.cmd}
      </div>
      {term.out.map((o) => (
        <div key={o} className="text-muted-foreground">
          {o}
        </div>
      ))}
      <div>
        <span className="text-accent-2">{term.prompt}</span> <span className="opacity-50">_</span>
      </div>
    </div>
  )
}

export function Modules() {
  const { t } = useLang()
  return (
    <Section id="modulos">
      <div className="container-site">
        <SectionHead title={modules.h2} titleClass="max-w-[26ch]" />
        <Blueprint />
        <Tabs defaultValue="resumos" className="mt-gap-block">
          <TabsList variant="line" className="relative w-full justify-start gap-2 rounded-none border-b p-0 group-data-horizontal/tabs:h-auto max-[420px]:gap-0">
            {modules.tabs.map((tab) => (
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
          {modules.tabs.map((tab) => (
            <TabsContent
              key={tab.id}
              value={tab.id}
              className="grid grid-cols-2 items-center gap-10 pt-8 text-base max-[860px]:grid-cols-1"
            >
              <div>
                <h3 className="text-[1.44rem]">{t(tab.h3)}</h3>
                <p className="mt-[0.9rem] max-w-[46ch] text-muted-foreground">{t(tab.p)}</p>
              </div>
              <div className="rounded-[3px] border bg-card p-5">
                <Mock id={tab.id} />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Section>
  )
}
