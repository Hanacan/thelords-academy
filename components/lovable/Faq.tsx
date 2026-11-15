"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { Emphasize } from "./SectionHead";

export function Faq() {
  const { t } = useSite();
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label-caps flex items-center gap-3 text-muted-foreground">
            <span className="text-primary">06</span>
            <span className="h-px w-8 bg-border-strong" />
            {t.nav.faq}
          </p>
          <h2 className="font-display headline mt-5 text-[clamp(2.5rem,5.2vw,4.6rem)] font-bold leading-[0.95]">
            <Emphasize text={f.title} />
          </h2>
          <p className="mt-5 max-w-sm text-[1.08rem] leading-relaxed text-muted-foreground">{f.sub}</p>
        </Reveal>

        <ul className="lg:col-span-8">
          {f.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal as="li" key={item.q} delay={i * 50} className="border-b border-border first:border-t">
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
                    <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-muted-foreground">{item.a}</p>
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
