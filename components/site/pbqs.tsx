"use client"

import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { pbqs } from "@/lib/content"

type Kind = (typeof pbqs.cards)[number]["kind"]

function Vis({ kind }: { kind: Kind }) {
  const box =
    "flex h-[124px] flex-col justify-center gap-[0.35rem] overflow-hidden border bg-background px-[0.7rem] py-[0.6rem] font-mono text-[0.68rem]"
  if (kind === "terminal")
    return (
      <div className={box} aria-hidden="true">
        <div>
          <span className="text-success">aluno@lab:~$</span> cat auth.log
        </div>
        <div className="text-muted-foreground">Failed password for root</div>
        <div className="text-muted-foreground">Failed password for root</div>
        <div>
          <span className="text-success">aluno@lab:~$</span> <span className="cursor-blink bg-primary" />
        </div>
      </div>
    )
  if (kind === "topology")
    return (
      <div className={box} aria-hidden="true">
        <svg viewBox="0 0 160 96" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
          <g className="stroke-muted-foreground" strokeWidth="1.2">
            <line x1="30" y1="48" x2="80" y2="24" />
            <line x1="30" y1="48" x2="80" y2="72" />
            <line x1="80" y1="24" x2="132" y2="48" />
            <line x1="80" y1="72" x2="132" y2="48" />
          </g>
          <g className="fill-muted stroke-border" strokeWidth="1.2">
            <rect x="14" y="38" width="32" height="20" />
            <rect x="64" y="62" width="32" height="20" />
            <rect x="116" y="38" width="32" height="20" />
          </g>
          <rect x="64" y="14" width="32" height="20" strokeWidth="1.2" className="stroke-primary" fill="color-mix(in srgb, var(--primary) 18%, var(--muted))" />
        </svg>
      </div>
    )
  if (kind === "dragdrop")
    return (
      <div className={box} aria-hidden="true">
        <div className="flex flex-wrap gap-[0.4rem]">
          {["phishing", "DDoS", "ransomware"].map((c) => (
            <span key={c} className="bg-primary px-2 py-[0.2rem] font-bold text-primary-foreground">
              {c}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-[0.4rem]">
          {["engenharia social", "disponibilidade"].map((c) => (
            <span key={c} className="border border-dashed border-muted-foreground px-2 py-1 text-muted-foreground">
              {c}
            </span>
          ))}
        </div>
      </div>
    )
  return (
    <div className={box} aria-hidden="true">
      {[
        ["Ação", "Deny"],
        ["Porta", "23"],
        ["Origem", "Any"],
      ].map(([k, v]) => (
        <div key={k} className="flex items-center justify-between gap-[0.6rem]">
          <span className="text-muted-foreground">{k}</span>
          <b className="min-w-[5.5rem] border bg-card px-2 py-[0.2rem] font-medium">{v}</b>
        </div>
      ))}
    </div>
  )
}

export function Pbqs() {
  const { t } = useLang()
  return (
    <Section id="pbqs">
      <div className="container-site">
        <SectionHead eyebrow={pbqs.eyebrow} title={pbqs.h2} lede={pbqs.lede} />
        <div className="mt-gap-block grid grid-cols-4 gap-card-gap max-[1100px]:grid-cols-2 max-[560px]:grid-cols-1">
          {pbqs.cards.map((c) => (
            <article
              key={c.kind}
              className="hover-bar cut-14 flex flex-col gap-[1.1rem] border bg-card p-[1.6rem] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-primary"
            >
              <Vis kind={c.kind} />
              <h3 className="text-[1.15rem]">{t(c.h3)}</h3>
              <p className="text-[0.88rem] text-muted-foreground">{t(c.p)}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid grid-cols-2 gap-card-gap max-[760px]:grid-cols-1">
          {pbqs.notes.map((n) => (
            <div key={n.h4.pt} className="border-l-[3px] border-accent-2 py-[0.2rem] pl-[1.1rem]">
              <h4 className="font-mono text-[0.76rem] font-semibold tracking-[0.08em] text-accent-2 uppercase">{t(n.h4)}</h4>
              <p className="mt-2 max-w-[52ch] text-[0.92rem] text-muted-foreground">{t(n.p)}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
