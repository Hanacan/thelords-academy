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

        <Reveal className="mt-14">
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

          <ul className="mt-6 flex flex-col gap-px md:flex-row">
            {m.domains.map((d) => (
              <li
                key={d.id}
                style={{ flexGrow: d.pct, flexBasis: 0 }}
                onMouseEnter={() => setActive(d.id)}
                onFocus={() => setActive(d.id)}
                tabIndex={0}
                className={cn(
                  "min-w-0 cursor-default rounded-2xl p-4 transition-colors duration-500 lg:min-w-[9rem]",
                  active === d.id && "bg-surface",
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

          <p className="mt-10 flex items-center gap-3 text-[1.05rem]">
            <span className="h-px w-10 bg-primary" />
            {m.focus}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
