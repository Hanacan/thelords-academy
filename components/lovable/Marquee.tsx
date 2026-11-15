"use client";

import { Pause, Play } from "lucide-react";

import { EXAM_CODES } from "@/content/site";
import { useSite } from "@/lib/site-context";

function Track({ items, reverse, render }: { items: string[]; reverse?: boolean; render: (s: string, i: number) => React.ReactNode }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex shrink-0 items-center" data-reverse={reverse ? "true" : "false"}>
        {[...loop, ...loop].map((s, i) => render(s, i))}
      </div>
    </div>
  );
}

export function Marquee() {
  const { t, paused, togglePaused } = useSite();
  return (
    <section aria-label="SY0-701, CS0-004, PT0-003, N10-009, 200-301, AZ-900, VMCE" className="relative border-y border-border py-8">
      <div className="container-fluid mb-4 flex justify-end">
        <button
          type="button"
          onClick={togglePaused}
          aria-pressed={paused}
          className="label-caps inline-flex items-center gap-2 text-faint transition-colors hover:text-foreground"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          {paused ? t.resume : t.pause}
        </button>
      </div>
      <div aria-hidden className="space-y-5">
        <Track
          items={EXAM_CODES}
          render={(code, i) => (
            <span key={i} className="flex items-center">
              <span
                className={
                  i % 2 === 0
                    ? "font-display px-6 text-[clamp(2.5rem,6vw,5rem)] font-bold text-foreground"
                    : "font-display px-6 text-[clamp(2.5rem,6vw,5rem)] font-bold text-transparent [-webkit-text-stroke:1.5px_var(--color-border-strong)]"
                }
              >
                {code}
              </span>
              <span className="h-2 w-2 rotate-45 bg-primary" />
            </span>
          )}
        />
        <Track
          reverse
          items={t.tags}
          render={(tag, i) => (
            <span key={i} className="label-caps flex items-center gap-6 px-3 text-muted-foreground">
              {tag}
              <span className="text-primary">◆</span>
            </span>
          )}
        />
      </div>
    </section>
  );
}
