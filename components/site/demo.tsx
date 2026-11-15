"use client"

import * as React from "react"
import { ArrowRight, Check, PencilLine, X } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Section } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { demo } from "@/lib/content"
import { cn } from "@/lib/utils"

type Mode = "treino" | "simulado"

export function Demo() {
  const { t } = useLang()
  const [mode, setMode] = React.useState<Mode>("treino")
  const [picked, setPicked] = React.useState<number | null>(null)
  const [resumoOpen, setResumoOpen] = React.useState(false)
  const [notesOpen, setNotesOpen] = React.useState(false)

  const changeMode = (v: unknown[]) => {
    if (!v.length) return
    setMode(String(v[v.length - 1]) as Mode)
    setPicked(null)
  }
  const choose = (i: number) => {
    if (mode === "simulado" && picked !== null) return
    setPicked(i)
  }

  return (
    <Section id="demo" className="bg-card">
      <div className="container-site">
        <div className="mb-gap-block flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="max-w-[24ch] text-[2.2rem]">{t(demo.h2)}</h2>
            <p className="mt-2 font-mono text-[0.78rem] text-muted-foreground">{t(demo.note)}</p>
          </div>
          <ToggleGroup
            aria-label={t(demo.modeLabel)}
            variant="segment"
            size="segment"
            spacing={0}
            value={[mode]}
            onValueChange={changeMode}
            className="rounded-[3px] border"
          >
            <ToggleGroupItem value="treino" className="px-[1.1rem] py-[0.6rem] group-data-[spacing=0]/toggle-group:px-[1.1rem]">
              {t(demo.modeTreino)}
            </ToggleGroupItem>
            <ToggleGroupItem value="simulado" className="px-[1.1rem] py-[0.6rem] group-data-[spacing=0]/toggle-group:px-[1.1rem]">
              {t(demo.modeSimulado)}
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="rounded-[3px] border bg-background p-[clamp(1.25rem,3vw,2.25rem)]">
          <span className="font-mono text-[0.72rem] tracking-[0.06em] text-accent-2 uppercase">{t(demo.domain)}</span>
          <p className="mt-[0.6rem] max-w-[60ch] text-[1.15rem]">{t(demo.stem)}</p>

          <div className="mt-6 flex flex-col gap-[0.7rem]">
            {demo.options.map((o, i) => {
              const isPicked = picked === i
              const revealed = mode === "treino" && isPicked
              return (
                <div key={o.letter}>
                  <button
                    type="button"
                    onClick={() => choose(i)}
                    aria-pressed={isPicked}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-[3px] border px-4 py-[0.85rem] text-left transition-[border-color,background-color,scale] duration-150 hover:border-accent-2 active:scale-[0.99]",
                      mode === "simulado" && isPicked && "border-primary bg-primary/10",
                      revealed && o.correct && "border-success bg-success/[0.12]",
                      revealed && !o.correct && "border-destructive bg-destructive/10"
                    )}
                  >
                    <span className="shrink-0 font-mono text-muted-foreground">{o.letter}</span>
                    <span>{t(o.text)}</span>
                  </button>
                  {revealed ? (
                    <div className="enter-feedback mt-[0.55rem] ml-8 border-l-2 pl-[0.9rem] text-[0.9rem] text-muted-foreground" role="status">
                      {o.correct ? (
                        <span className="inline-flex items-center gap-1 text-success">
                          <Check className="size-3.5" aria-hidden="true" /> {t(demo.right)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-destructive">
                          <X className="size-3.5" aria-hidden="true" /> {t(demo.wrong)}
                        </span>
                      )}{" "}
                      {t(o.why)}
                      {"hypo" in o && o.hypo ? <span className="mt-[0.4rem] block italic">{t(o.hypo)}</span> : null}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          {mode === "simulado" ? <p className="mt-4 font-mono text-[0.78rem] text-muted-foreground">{t(demo.simNote)}</p> : null}

          <div className="mt-7 grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
            <div className="relative">
              <button
                type="button"
                aria-expanded={resumoOpen}
                onClick={() => setResumoOpen((v) => !v)}
                className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-dashed px-[0.9rem] py-[0.6rem] text-left font-mono text-[0.78rem] tracking-[0.03em] transition-[color,border-color,scale] hover:border-accent-2 hover:text-accent-2 active:scale-[0.97]"
              >
                <ArrowRight className="size-3.5" aria-hidden="true" />
                {t(demo.resumoBtn)}
              </button>
              {resumoOpen ? (
                <div className="absolute top-[calc(100%+6px)] left-0 z-[5] w-[min(320px,90vw)] origin-top-left rounded-[3px] border bg-muted px-4 py-[0.9rem] transition-[opacity,scale] duration-200 starting:scale-[0.97] starting:opacity-0 text-[0.85rem] shadow-[0_12px_30px_-15px_var(--shadow)]">
                  <span className="mb-[0.4rem] block font-mono text-[0.7rem] text-accent-2">{t(demo.resumoLoc)}</span>
                  {t(demo.resumoText)}
                  <br />
                  <a href="#modulos" className="font-mono text-[0.78rem] text-accent-2">
                    {t(demo.resumoOpen)}
                  </a>
                </div>
              ) : null}
            </div>
            <div>
              <button
                type="button"
                aria-expanded={notesOpen}
                onClick={() => setNotesOpen((v) => !v)}
                className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-dashed px-[0.9rem] py-[0.6rem] text-left font-mono text-[0.78rem] tracking-[0.03em] transition-[color,border-color,scale] hover:border-accent-2 hover:text-accent-2 active:scale-[0.97]"
              >
                <PencilLine className="size-3.5" aria-hidden="true" />
                {t(demo.notesBtn)}
              </button>
              {notesOpen ? (
                <textarea
                  aria-label={t(demo.notesBtn)}
                  placeholder={t(demo.notesPlaceholder)}
                  className="mt-3 min-h-[4.5rem] w-full resize-y rounded-[3px] border bg-background px-3 py-[0.6rem] text-[0.9rem]"
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
