"use client"

import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { languages } from "@/lib/content"
import { cn } from "@/lib/utils"

export function Languages() {
  const { t } = useLang()
  return (
    <Section id="idiomas">
      <div className="container-site">
        <SectionHead eyebrow={languages.eyebrow} title={languages.h2} lede={languages.lede} />
        <div className="mt-gap-block grid grid-cols-2 gap-card-gap max-[820px]:grid-cols-1">
          {languages.panels.map((p) => (
            // Painéis fixos em cada idioma: não mudam com o alternador, de propósito.
            <div key={p.lang} lang={p.lang} className="cut-tr-16 relative border bg-card p-[1.4rem]">
              <span className="inline-block bg-primary px-[0.6rem] py-1 font-mono text-[0.7rem] font-bold tracking-[0.1em] text-primary-foreground">
                {p.chip}
              </span>
              <p className="mt-4 text-[1.02rem]">{p.q}</p>
              <div className="mt-4 flex flex-col gap-2">
                {p.opts.map((o, i) => (
                  <div
                    key={o}
                    className={cn(
                      "flex gap-3 border border-l-[3px] px-[0.8rem] py-[0.55rem] text-[0.9rem]",
                      i === p.correct && "border-success bg-success/10"
                    )}
                  >
                    <b className={cn("font-mono", i === p.correct ? "text-success" : "text-muted-foreground")}>
                      {String.fromCharCode(65 + i)}
                    </b>
                    <span>{o}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[0.86rem] text-muted-foreground">
                <b className="font-mono text-success">{String.fromCharCode(65 + p.correct)}:</b> {p.why}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-[0.6rem]">
          {languages.strip.map((s) => (
            <span
              key={s.pt}
              className="border px-3 py-[0.35rem] font-mono text-[0.74rem] tracking-[0.06em] text-muted-foreground uppercase"
            >
              {t(s)}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
