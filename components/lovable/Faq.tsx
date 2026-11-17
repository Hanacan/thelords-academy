"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { Emphasize, Kicker } from "./SectionHead";

export function Faq() {
  const { t } = useSite();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Kicker index="05" label={t.nav.faq} />
          <h2 className="font-display headline mt-5 text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-semibold leading-[1.1] text-balance">
            <Emphasize text={f.title} />
          </h2>
          <p className="mt-5 max-w-sm text-[1.08rem] leading-relaxed text-muted-foreground">{f.sub}</p>
        </Reveal>

        <ul className="frame self-start overflow-hidden rounded-[2rem] bg-surface lg:col-span-8">
          {f.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={item.q} delay={i * 50} className="border-b border-border px-6 last:border-b-0 sm:px-8">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                  >
                    <span
                      className={cn(
                        "font-display text-[clamp(1.1rem,1.6vw,1.35rem)] font-medium leading-snug tracking-[-0.015em] transition-colors",
                        isOpen ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        isOpen ? "rotate-45 border-primary bg-primary text-primary-foreground" : "border-border-strong",
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-[var(--ease-fluid)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-2xl pb-7 leading-relaxed text-muted-foreground sm:pr-14">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
