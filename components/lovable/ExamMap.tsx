"use client";

import { useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

export function ExamMap() {
  const { t } = useSite();
  const m = t.map;
  const top = m.domains.reduce((a, b) => (b.pct > a.pct ? b : a));
  const [active, setActive] = useState(top.id);

  return (
    <section id="mapa" className="pb-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead
          index="04"
          kicker={t.nav.map}
          title={m.title}
          aside={<p className="text-[0.95rem] leading-relaxed text-muted-foreground lg:text-right">{m.source}</p>}
        />

        <Reveal className="frame mt-10 rounded-[2rem] bg-surface p-5 sm:p-8">
          <p className="label-caps text-success">{m.label}</p>
          <div className="mt-5 flex h-4 gap-1 overflow-hidden rounded-full">
            {m.domains.map((d) => (
              <div
                key={d.id}
                style={{ flexGrow: d.pct }}
                className={cn(
                  "h-full rounded-full transition-colors duration-500",
                  active === d.id ? "bg-primary" : "bg-surface-2",
                )}
              />
            ))}
          </div>

          <ul className="mt-6 flex flex-col overflow-hidden rounded-2xl border border-border-strong bg-background md:flex-row">
            {m.domains.map((d) => (
              <li
                key={d.id}
                style={{ flexGrow: d.pct, flexBasis: 0 }}
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
                tabIndex={0}
                className={cn(
                  "min-w-0 cursor-default border-b border-border p-4 transition-colors duration-500 last:border-b-0 md:min-w-[9rem] md:border-b-0 md:border-r md:last:border-r-0",
                  active === d.id && "bg-accent/50",
                )}
              >
                <span className="font-mono text-[0.75rem] text-faint">{d.id}</span>
                <p
                  className={cn(
                    "font-display mt-2 text-[clamp(2.2rem,3.6vw,3.25rem)] font-bold leading-none transition-colors duration-500",
                    active === d.id ? "text-primary" : "text-foreground",
                  )}
                >
                  {d.pct}%
                </p>
                <p className="mt-2 text-[0.9rem] leading-snug text-muted-foreground">{d.name}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 flex items-center gap-3 border-t border-border pt-6 text-[1.05rem]">
            <span className="h-px w-10 bg-primary" />
            {m.focus}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
