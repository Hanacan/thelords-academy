"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";

/**
 * Sets the closing words of a title in the accent (same straight sans, lighter weight, cyan).
 * Purely visual: the text itself is rendered unchanged.
 */
export function Emphasize({ text, words = 2 }: { text: string; words?: number }) {
  const parts = text.trim().split(/\s+/);
  const n = parts.length <= 2 ? 1 : Math.min(words, parts.length - 1);
  const lead = parts.slice(0, parts.length - n).join(" ");
  const tail = parts.slice(parts.length - n).join(" ");
  return (
    <>
      {lead}{" "}
      <span className="title-accent">{tail}</span>
    </>
  );
}

/** Section marker: a boxed running index on a ruled line, like a document tab. */
export function Kicker({ index, label }: { index: string; label?: ReactNode }) {
  return (
    <p className="label-caps flex items-center gap-3 text-muted-foreground">
      <span className="rounded-md border border-primary/60 bg-primary/10 px-2 py-1 text-primary">{index}</span>
      {label ? <span>{label}</span> : null}
      <span aria-hidden className="h-px min-w-8 flex-1 bg-border-strong" />
    </p>
  );
}

/** Editorial section heading: running index, kicker and a large title. */
export function SectionHead({
  index,
  kicker,
  title,
  sub,
  className,
  aside,
}: {
  index: string;
  kicker?: string;
  title: ReactNode;
  sub?: ReactNode;
  className?: string;
  aside?: ReactNode;
}) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end", className)}>
      <Reveal className="lg:col-span-8">
        <Kicker index={index} label={kicker} />
        <h2 className="font-display headline mt-5 text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-semibold leading-[1.1] text-balance">
          {typeof title === "string" ? <Emphasize text={title} /> : title}
        </h2>
        {sub ? <p className="mt-5 max-w-xl text-[1.12rem] leading-relaxed text-muted-foreground">{sub}</p> : null}
      </Reveal>
      {aside ? <Reveal delay={120} className="lg:col-span-4">{aside}</Reveal> : null}
    </div>
  );
}
