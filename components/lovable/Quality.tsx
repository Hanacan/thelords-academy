"use client";

import Image from "next/image";
import { Check, X } from "lucide-react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const DOMAIN_SCORES = [82, 64, 71, 58, 77];

/** Cronômetro de prova desenhado à mão em SVG (20/11/2026): substitui o ícone genérico dentro do anel. */
function Stopwatch() {
  return (
    <svg viewBox="0 0 64 64" className="mx-auto block h-[4.4rem] w-[4.4rem]" aria-hidden>
      {/* coroa e botão lateral */}
      <rect x="27.5" y="4.5" width="9" height="4" rx="1.2" fill="currentColor" className="text-muted-foreground" />
      <rect x="30.5" y="8" width="3" height="4.5" fill="currentColor" className="text-muted-foreground" />
      <rect x="47.9" y="16.1" width="6" height="3" rx="1" fill="currentColor" className="text-muted-foreground" transform="rotate(45 50.9 17.6)" />
      {/* caixa */}
      <circle cx="32" cy="36" r="24" fill="var(--color-background)" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
      {/* tempo restante: setor ciano a partir das 12 horas */}
      <path d="M32 36 L32 19 A17 17 0 1 1 16.59 43.18 Z" fill="var(--color-primary)" fillOpacity="0.22" />
      <path d="M32 19 A17 17 0 1 1 16.59 43.18" fill="none" stroke="var(--color-primary)" strokeWidth="2.2" />
      {/* marcações */}
      <path d="M41.6 19.37L42.6 17.64 M48.63 26.4L50.36 25.4 M48.63 45.6L50.36 46.6 M41.6 52.63L42.6 54.36 M22.4 52.63L21.4 54.36 M15.37 45.6L13.64 46.6 M15.37 26.4L13.64 25.4 M22.4 19.37L21.4 17.64" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="text-faint" />
      <path d="M32.0 18.4L32.0 14.8 M49.6 36.0L53.2 36.0 M32.0 53.6L32.0 57.2 M14.4 36.0L10.8 36.0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-foreground" />
      {/* ponteiro */}
      <path d="M32 36 L18.41 42.34" stroke="var(--color-primary)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="36" r="2.6" fill="var(--color-primary)" />
      <circle cx="32" cy="36" r="1" fill="var(--color-background)" />
    </svg>
  );
}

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
                    // Cronômetro desenhado (coroa, botão lateral, 12 marcações, tempo restante em ciano), centralizado na coluna.
                    <Stopwatch />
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
