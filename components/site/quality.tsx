"use client"

import { Check, X } from "lucide-react"

import { Section } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { languages, modules, quality } from "@/lib/content"
import { cn } from "@/lib/utils"

const tile =
  "cut-14 relative flex flex-col justify-between gap-5 overflow-hidden border bg-card p-[clamp(1.1rem,2vw,1.6rem)] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-primary"
const title = "text-[clamp(1rem,1.3vw,1.15rem)] leading-snug font-bold"

/**
 * Quadrados de qualidade logo após o hero: cada um prova uma coisa com uma imagem do produto
 * e um título curto. Sem parágrafo. O maior mostra o diferencial principal: a explicação do erro.
 */
export function Quality() {
  const { t, lang } = useLang()
  const q = quality.tiles
  const doms = modules.blueprint.domains
  const score = [82, 64, 71, 58, 77] // tela ilustrativa de relatório, não estatística
  const q2 = languages.panels[lang === "en" ? 1 : 0]

  return (
    <Section id="qualidade">
      <div className="container-site">
        <h2 className="mt-gap-in max-w-[22ch] text-[clamp(2rem,3.4vw,2.8rem)]">{t(quality.h2)}</h2>

        <div className="mt-gap-block grid auto-rows-[minmax(13rem,auto)] grid-cols-4 gap-card-gap max-[900px]:grid-cols-2">
          {/* Destaque: explicação do erro */}
          <article className={cn(tile, "col-span-2 row-span-2 max-[900px]:row-span-1")}>
            {/* Questão inteira: a errada escolhida, a certa revelada e o porquê */}
            <div aria-hidden="true" className="flex flex-col gap-2">
              <p className="mb-2 max-w-[48ch] text-[1rem]">{q2.q}</p>
              {q2.opts.map((o, i) => {
                const wrong = i === 2
                const right = i === q2.correct
                return (
                  <div
                    key={o}
                    className={cn(
                      "flex items-center gap-3 rounded-[3px] border px-4 py-2.5 text-[0.92rem]",
                      wrong && "border-destructive bg-destructive/10",
                      right && "border-success bg-success/10"
                    )}
                  >
                    {wrong ? <X className="size-4 shrink-0 text-destructive" /> : right ? <Check className="size-4 shrink-0 text-success" /> : <span className="w-4 shrink-0 font-mono text-muted-foreground">{String.fromCharCode(65 + i)}</span>}
                    {o}
                  </div>
                )
              })}
              <p className="mt-2 border-l-2 border-destructive/60 pl-4 text-[0.92rem] text-muted-foreground">{t(q.explain.why)}</p>
            </div>
            <h3 className="max-w-[16ch] text-[clamp(1.6rem,2.8vw,2.4rem)] leading-[1.05]">{t(q.explain.title)}</h3>
          </article>

          <article className={tile}>
            <span aria-hidden="true" className="tabular font-display text-[clamp(2.4rem,4.5vw,3.8rem)] leading-none font-extrabold tracking-[-0.04em] text-primary">
              {q.real.big}
            </span>
            <h3 className={title}>{t(q.real.title)}</h3>
          </article>

          <article className={tile}>
            <span aria-hidden="true" className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-0.03em]">
              {q.lang.big}
            </span>
            <h3 className={title}>{t(q.lang.title)}</h3>
          </article>

          <article className={tile}>
            <div aria-hidden="true" className="border bg-background px-3 py-2.5 font-mono text-[0.72rem] leading-relaxed">
              <div>
                <span className="text-success">$</span> nmap -sV 10.0.0.5
              </div>
              <div className="text-muted-foreground">22/tcp open ssh</div>
              <div>
                <span className="text-success">$</span> <span className="cursor-blink bg-primary" />
              </div>
            </div>
            <h3 className={title}>{t(q.pbq.title)}</h3>
          </article>

          <article className={tile}>
            <ul aria-hidden="true" className="flex flex-col gap-1.5">
              {doms.map((d, i) => (
                <li key={d.n} className="grid grid-cols-[2rem_1fr] items-center gap-2 font-mono text-[0.68rem] text-muted-foreground">
                  {d.n}
                  <span className="h-1.5 bg-muted">
                    <span className="block h-full bg-progress" style={{ width: `${score[i]}%` }} />
                  </span>
                </li>
              ))}
            </ul>
            <h3 className={title}>{t(q.report.title)}</h3>
          </article>
        </div>
      </div>
    </Section>
  )
}
