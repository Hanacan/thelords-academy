"use client";

import Image from "next/image";
import { Check, Timer, X } from "lucide-react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const DOMAIN_SCORES = [82, 64, 71, 58, 77];

export function Quality() {
  const { t } = useSite();
  const q = t.quality;

  return (
    <section id="qualidade" className="py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead index="01" title={q.title} />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <article className="frame corner-marks h-full rounded-[2rem] bg-surface p-7 sm:p-10">
              <p className="max-w-lg text-[1.05rem] leading-relaxed">{q.question}</p>
              <ul className="mt-6 grid gap-2">
                {q.options.map((opt, i) => {
                  const right = i === q.correct;
                  const wrong = i === q.wrongPick;
                  return (
                    <li
                      key={opt}
                      className={cn(
                        "flex items-center gap-4 rounded-2xl border px-4 py-3 text-[0.95rem]",
                        right && "border-success/50 bg-success/10",
                        wrong && "border-destructive/50 bg-destructive/10",
                        !right && !wrong && "border-border text-muted-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-6 w-6 place-items-center rounded-full font-mono text-[0.7rem]",
                          right && "bg-success text-primary-foreground",
                          wrong && "bg-destructive text-destructive-foreground",
                          !right && !wrong && "border border-border-strong",
                        )}
                      >
                        {right ? <Check className="h-3 w-3" /> : wrong ? <X className="h-3 w-3" /> : String.fromCharCode(65 + i)}
                      </span>
                      {opt}
                    </li>
                  );
                })}
              </ul>
              {/* As duas lições de cada erro: por que está errada e qual pergunta a tornaria a certa (20/11/2026). */}
              <div className="mt-5 space-y-3">
                <div className="border-l-2 border-destructive pl-4">
                  <p className="text-[0.8rem] text-faint">{q.wrongLabel}</p>
                  <p className="mt-0.5 text-[0.92rem] text-muted-foreground">{q.note}</p>
                </div>
                <div className="border-l-2 border-primary pl-4">
                  <p className="text-[0.8rem] text-faint">{q.wouldLabel}</p>
                  <p className="mt-0.5 text-[0.95rem]">{q.wouldQuestion}</p>
                </div>
              </div>
              <h3 className="font-display headline mt-10 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold leading-[1.12] text-balance">
                {q.cardTitle}
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground text-pretty">{q.cardSub}</p>
            </article>
          </Reveal>

          <div className="frame flex flex-col overflow-hidden rounded-[2rem] bg-surface lg:col-span-5">
            {q.items.map((item, i) => (
              <Reveal
                key={item.text}
                delay={i * 90}
                className="group flex flex-1 items-center gap-6 border-b border-border px-6 py-6 last:border-b-0 sm:px-8"
              >
                <div className="w-[8.5rem] shrink-0 border-r border-border pr-6">
                  {item.kind === "summary" ? (
                    // Miniatura de três páginas reais do resumo (as mesmas da aba Resumo Explicado).
                    <div className="relative h-[4.6rem]" aria-hidden>
                      {t.how.pages.map((pg, n) => (
                        <span
                          key={pg.src}
                          className="absolute top-0 block w-[3.4rem] overflow-hidden rounded-[3px] bg-white shadow-[0_6px_14px_-6px_oklch(0_0_0/0.6)] ring-1 ring-black/10"
                          style={{ left: `${n * 1.45}rem`, rotate: `${(n - 1) * 5}deg`, zIndex: n === 1 ? 2 : 1 }}
                        >
                          <Image src={pg.src} width={pg.w} height={pg.h} alt="" sizes="56px" className="block aspect-[3/4] h-auto w-full object-cover object-top" />
                        </span>
                      ))}
                    </div>
                  ) : item.kind === "time" ? (
                    // Tempo genérico: varia por certificação, então nada de "90 min" fixo (20/11/2026).
                    <span className="relative grid h-[3.6rem] w-[3.6rem] place-items-center" aria-hidden>
                      <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90">
                        <circle cx="20" cy="20" r="17" fill="none" stroke="var(--color-surface-2)" strokeWidth="3" />
                        <circle cx="20" cy="20" r="17" fill="none" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray="68 100" />
                      </svg>
                      <Timer className="h-5 w-5 text-primary" />
                    </span>
                  ) : item.kind === "lang" ? (
                    <span className="font-display text-[2.4rem] font-bold leading-none text-primary">{item.big}</span>
                  ) : item.kind === "terminal" ? (
                    <div className="rounded-xl bg-background p-3 font-mono text-[0.68rem] leading-relaxed">
                      <div>
                        <span className="text-success">$</span> nmap -sV 10.0.0.5
                      </div>
                      <div className="text-muted-foreground">22/tcp open ssh</div>
                      <div>
                        <span className="text-success">$</span> <span className="caret inline-block h-3 w-1.5 translate-y-0.5 bg-primary" />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {DOMAIN_SCORES.map((v, d) => (
                        <div key={d} className="flex items-center gap-2">
                          <span className="w-6 font-mono text-[0.62rem] text-faint">{d + 1}.0</span>
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                            <span className="block h-full rounded-full bg-warning" style={{ width: `${v}%` }} />
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <p className="font-display text-[1.3rem] font-medium leading-snug tracking-[-0.02em]">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
