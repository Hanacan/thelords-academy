"use client";

import { Check, Minus } from "lucide-react";
import { useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function Packages() {
  const { t } = useSite();
  const p = t.packages;
  const [plan, setPlan] = useState(1);

  return (
    <section id="pacotes" className="relative bg-surface py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead index="04" kicker={p.kicker} title={p.title} sub={p.sub} />

        {/* Mobile: pick a plan */}
        <div role="tablist" className="frame mt-10 inline-flex rounded-full bg-background p-1 md:hidden">
          {p.plans.map((pl, i) => (
            <button
              key={pl.name}
              role="tab"
              type="button"
              aria-selected={plan === i}
              onClick={() => setPlan(i)}
              className={cn(
                "min-h-11 flex-1 rounded-full px-2 py-2 text-[0.82rem] leading-tight transition-colors",
                plan === i ? "bg-foreground text-background" : "text-muted-foreground",
              )}
            >
              {pl.name}
            </button>
          ))}
        </div>

        <div className="frame mt-6 rounded-[1.75rem] bg-background p-6 md:hidden">
          <p className="font-display text-[1.6rem] font-semibold text-primary">{p.plans[plan]?.name}</p>
          <p className="mt-1 text-[0.92rem] text-muted-foreground">{p.plans[plan]?.desc}</p>
          <ul className="mt-5">
            {p.features.map((f, fi) => {
              const yes = fi < (p.plans[plan]?.includes ?? 0);
              return (
                <li key={f} className="flex items-start gap-4 border-t border-border py-4">
                  {yes ? (
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success text-primary-foreground">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  ) : (
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border-strong text-faint">
                      <Minus className="h-3 w-3" />
                    </span>
                  )}
                  <span className={cn("text-[0.95rem]", !yes && "text-faint")}>
                    {f}
                    <span className="sr-only">: {yes ? p.included : p.notIncluded}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="corner-marks mt-10 hidden md:block">
        <Reveal className="frame overflow-hidden rounded-[2rem] bg-background">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[40%] p-8 align-bottom">
                  <span className="sr-only" />
                </th>
                {p.plans.map((pl, i) => (
                  <th
                    key={pl.name}
                    scope="col"
                    onMouseEnter={() => setPlan(i)}
                    className={cn(
                      "border-l border-border p-8 align-top font-normal transition-colors duration-500",
                      plan === i ? "bg-accent/60" : "",
                    )}
                  >
                    <span
                      className={cn(
                        "font-display block text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-tight",
                        plan === i && "text-primary",
                      )}
                    >
                      {pl.name}
                    </span>
                    <span className="mt-2 block text-[0.9rem] leading-snug text-muted-foreground">{pl.desc}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.features.map((f, fi) => (
                <tr key={f} className="border-t border-border">
                  <th scope="row" className="p-6 pl-8 text-[0.95rem] font-normal">
                    {f}
                  </th>
                  {p.plans.map((pl, i) => {
                    const yes = fi < pl.includes;
                    return (
                      <td
                        key={pl.name}
                        className={cn(
                          "border-l border-border p-6 pl-8 transition-colors duration-500",
                          plan === i && "bg-accent/60",
                        )}
                      >
                        <span className="sr-only">{yes ? p.included : p.notIncluded}</span>
                        {yes ? (
                          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full bg-success text-primary-foreground">
                            <Check className="h-4 w-4" />
                          </span>
                        ) : (
                          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full border border-border-strong text-faint">
                            <Minus className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {p.compare.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="frame rounded-[1.75rem] bg-background p-7">
              <h3 className="font-display text-[2rem] font-semibold leading-tight text-success">{c.title}</h3>
              <dl className="mt-5 space-y-4 border-t border-border pt-5">
                <div>
                  <dt className="text-[0.8rem] text-faint">{p.oldWay}</dt>
                  <dd className="mt-1 text-muted-foreground line-through decoration-faint">{c.old}</dd>
                </div>
                <div>
                  <dt className="text-[0.8rem] text-faint">{p.ourWay}</dt>
                  <dd className="mt-1 text-[1.1rem] leading-snug">{c.ours}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
