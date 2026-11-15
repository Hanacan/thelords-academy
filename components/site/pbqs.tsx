"use client"

import { Section, SectionHead } from "@/components/site/section"
import { useLang } from "@/lib/i18n"
import { modules, pbqs } from "@/lib/content"

type Kind = (typeof pbqs.cards)[number]["kind"]

export function Vis({ kind }: { kind: Kind }) {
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

/** Saída ilustrativa do terminal (IPs de documentação, RFC 5737). Soma 47, igual à contagem acima. */
const LEAD_OUT = [
  ["21", "203.0.113.44"],
  ["17", "198.51.100.9"],
  ["9", "192.0.2.77"],
] as const

/** Terminal do formato em destaque: uma investigação curta, como a PBQ aparece na prova. */
export function LeadTerminal() {
  const term = modules.terminal
  return (
    <div className="overflow-hidden border bg-background font-mono text-[0.76rem] leading-[1.75]" aria-hidden="true">
      <div className="flex items-center justify-between gap-4 border-b px-4 py-2 text-[0.66rem] tracking-[0.08em] text-muted-foreground uppercase">
        <span>terminal</span>
        <span>/var/log</span>
      </div>
      <div className="px-4 py-3">
        <div>
          <span className="text-success">{term.prompt}</span> grep -c &quot;Failed password&quot; auth.log
        </div>
        <div className="text-muted-foreground">47</div>
        <div>
          <span className="text-success">{term.prompt}</span> grep &quot;Failed&quot; auth.log | awk &apos;{"{print $NF}"}&apos; | sort | uniq -c
        </div>
        {LEAD_OUT.map(([n, ip]) => (
          <div key={ip} className="tabular whitespace-pre text-muted-foreground">
            {n.padStart(7, " ")} <span className="text-foreground">{ip}</span>
          </div>
        ))}
        <div>
          <span className="text-success">{term.prompt}</span> <span className="cursor-blink bg-primary" />
        </div>
      </div>
    </div>
  )
}

export function Pbqs() {
  const { t } = useLang()
  const [lead, ...rest] = pbqs.cards
  return (
    <Section id="pbqs">
      <div className="container-site">
        <SectionHead eyebrow={pbqs.eyebrow} title={pbqs.h2} lede={pbqs.lede} />
        {/* Hierarquia: o terminal é o formato mais característico de segurança e lidera; os outros três seguem menores */}
        <article className="hover-bar cut-14 mt-gap-block grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center gap-[clamp(1.5rem,4vw,3.5rem)] border bg-card p-[clamp(1.4rem,3vw,2.25rem)] transition-[translate,border-color] duration-200 hover:-translate-y-[3px] hover:border-primary max-[860px]:grid-cols-1">
          <LeadTerminal />
          <div>
            <h3 className="text-[clamp(1.5rem,2.4vw,2rem)]">{t(lead.h3)}</h3>
            <p className="mt-3 max-w-[44ch] text-muted-foreground">{t(lead.p)}</p>
          </div>
        </article>
        <div className="mt-card-gap grid grid-cols-3 gap-card-gap max-[760px]:grid-cols-1">
          {rest.map((c) => (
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
