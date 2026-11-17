"use client";

import { Check, X } from "lucide-react";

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
              <p className="mt-5 border-l-2 border-destructive pl-4 text-[0.92rem] text-muted-foreground">{q.note}</p>
              <h3 className="font-display headline mt-10 text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-semibold leading-[1.12] text-balance">
                {q.cardTitle}
              </h3>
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
                  {i === 0 || i === 1 ? (
                    <span className="font-display text-[2.4rem] font-bold leading-none text-primary">{item.big}</span>
                  ) : i === 2 ? (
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
