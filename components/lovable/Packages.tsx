"use client";

import { ArrowRight, Check } from "lucide-react";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Packages() {
  const { t } = useSite();
  const p = t.packages;

  return (
    <section id="pacotes" className="relative bg-surface py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead index="04" kicker={p.kicker} title={p.title} sub={p.sub} />

        {/* Cartões em degraus (pedido do usuário, 17/11/2026: "mais destaque"). Cada nível soma ao anterior,
            então o cartão mostra só o que entra nele, e a barra de três segmentos marca o nível, como a barra do simulado. */}
        <div className="relative mt-12">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[10%] top-[8%] bottom-[8%] -z-0 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-primary)_16%,transparent),transparent)] blur-2xl"
          />
          <ul className="relative grid gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-5">
            {p.plans.map((pl, i) => {
              const featured = i === p.featured;
              const from = i === 0 ? 0 : p.plans[i - 1].includes;
              return (
                <Reveal as="li" key={pl.name} delay={i * 90} className="flex">
                  <article
                    className={cn(
                      "group relative flex w-full flex-col rounded-[6px] border p-7 sm:p-8",
                      "transition-[translate,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                      featured
                        ? "corner-marks border-primary/55 bg-background shadow-[0_24px_60px_-28px_color-mix(in_oklab,var(--color-primary)_55%,transparent)] lg:-translate-y-4"
                        : "border-border bg-background/70 hover:-translate-y-1 hover:border-border-strong",
                    )}
                  >
                    {featured ? (
                      <span className="absolute -top-3.5 left-7 rounded-full bg-primary px-3 py-1 text-[0.78rem] font-semibold text-primary-foreground sm:left-8">
                        {p.featuredLabel}
                      </span>
                    ) : null}
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-[0.78rem] tracking-[0.08em] text-muted-foreground uppercase">{pl.level}</span>
                      <span aria-hidden className="flex gap-1">
                        {p.plans.map((_, s) => (
                          <span
                            key={s}
                            className={cn("h-1.5 w-7 rounded-full", s <= i ? "bg-primary" : "bg-border-strong")}
                          />
                        ))}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "font-display mt-6 text-[clamp(1.9rem,1.5rem+1.2vw,2.5rem)] leading-[1.1] font-semibold text-balance",
                        featured && "text-primary",
                      )}
                    >
                      {pl.name}
                    </h3>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground text-pretty">{pl.desc}</p>

                    <div className="mt-7 border-t border-border pt-6">
                      <p className="text-[0.88rem] font-medium">{pl.base}</p>
                      <ul className="mt-4 space-y-3.5">
                        {p.features.slice(from, pl.includes).map((f) => (
                          <li key={f} className="flex items-start gap-3 text-[0.95rem] leading-snug">
                            <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success text-primary-foreground">
                              <Check aria-hidden className="h-3 w-3" />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-9">
                      <p className="text-[0.82rem] text-faint">{p.priceNote}</p>
                      <a
                        href="#certificacoes"
                        className={cn(
                          "group/cta mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 font-medium",
                          "transition-[translate,background-color,border-color,color] duration-200 active:scale-[0.97]",
                          featured
                            ? "bg-primary text-primary-foreground hover:-translate-y-0.5"
                            : "border border-border-strong text-foreground hover:border-primary/70 hover:text-primary",
                        )}
                      >
                        {p.cta}
                        <ArrowRight aria-hidden className="h-4 w-4 transition-[translate] duration-200 group-hover/cta:translate-x-0.5" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>
        </div>

      </div>
    </section>
  );
}
