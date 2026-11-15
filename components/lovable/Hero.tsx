"use client";

import { ArrowDown, ArrowRight, Check, X } from "lucide-react";
import { useEffect, useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";

function useCountdown(start: number) {
  const { paused } = useSite();
  const [secs, setSecs] = useState(start);
  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setSecs((s) => (s > 0 ? s - 1 : start)), 1000);
    return () => window.clearInterval(id);
  }, [paused, start]);
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function QuizCard() {
  const { t } = useSite();
  const q = t.quiz;
  const [picked, setPicked] = useState<number | null>(null);
  const time = useCountdown(74 * 60 + 10);
  const isRight = picked === q.correct;

  return (
    <div className="relative">
      <div className="frame corner-marks rounded-[1.75rem] bg-surface">
        <div className="flex items-center justify-between gap-4 border-b border-border-strong px-6 py-4">
          <span className="label-caps text-muted-foreground">{q.header}</span>
          <span className="label-caps text-muted-foreground">
            {q.time} <span className="ml-1 text-[0.85rem] font-semibold tabular-nums text-primary">{time}</span>
          </span>
        </div>

        <div className="px-6 pb-6 pt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="label-caps text-faint">{q.progress}</span>
            <span className="label-caps text-success">{q.domain}</span>
          </div>
          <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full w-[15%] rounded-full bg-warning" />
          </div>

          <p className="mt-5 text-[1.05rem] leading-relaxed">{q.question}</p>

          <ul className="mt-5 border-y border-border">
            {q.options.map((opt, i) => {
              const chosen = picked === i;
              const right = chosen && i === q.correct;
              const wrong = chosen && i !== q.correct;
              return (
                <li key={opt} className="border-b border-border last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setPicked(i)}
                    aria-pressed={chosen}
                    className={cn(
                      "group relative flex w-full items-center gap-4 px-3 py-3.5 text-left transition-colors duration-300",
                      "before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-transparent before:transition-colors",
                      "hover:bg-surface-2/50",
                      right && "bg-success/10 before:bg-success hover:bg-success/10",
                      wrong && "bg-destructive/10 before:bg-destructive hover:bg-destructive/10",
                    )}
                  >
                    <span
                      className={cn(
                        "grid h-7 w-7 shrink-0 place-items-center rounded-full border border-border-strong font-mono text-[0.72rem] text-muted-foreground transition-colors",
                        right && "border-success bg-success text-primary-foreground",
                        wrong && "border-destructive bg-destructive text-destructive-foreground",
                      )}
                    >
                      {right ? <Check className="h-3.5 w-3.5" /> : wrong ? <X className="h-3.5 w-3.5" /> : String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-[0.95rem]">{opt}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            aria-live="polite"
            className={cn(
              "mt-5 min-h-[3.25rem] border-l-2 pl-4 text-[0.9rem] leading-relaxed transition-colors",
              picked === null ? "border-border-strong text-faint" : isRight ? "border-success" : "border-destructive",
            )}
          >
            {picked === null ? (
              <p>{q.idle}</p>
            ) : (
              <div key={picked} className="animate-in fade-in duration-200">
                <p>
                  <strong className={cn("font-semibold", isRight ? "text-success" : "text-destructive")}>
                    {isRight ? q.right : q.wrong}
                  </strong>{" "}
                  <span className="text-foreground">{isRight ? q.whyRight : q.whyWrong}:</span>{" "}
                  <span className="text-muted-foreground">{q.explanations[picked].why}</span>
                </p>
                {!isRight && q.explanations[picked].wouldBe ? (
                  <p className="mt-2">
                    <span className="text-foreground">{q.wouldBe}</span>{" "}
                    <span className="text-muted-foreground">{q.explanations[picked].wouldBe}</span>
                  </p>
                ) : null}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-strong bg-background/40 px-6 py-4">
          <span className="label-caps text-faint">{q.mode}</span>
          <a href="#como-funciona" className="inline-flex items-center gap-1.5 text-[0.88rem] text-success hover:underline">
            {q.link} <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Margin notes instead of floating pills */}
      <span
        style={{ ["--r" as string]: "-3deg" }}
        className="float-slow absolute -top-5 right-6 hidden rounded-full bg-success px-3.5 py-1.5 text-[0.78rem] font-medium text-primary-foreground shadow-lg sm:inline-flex"
      >
        {q.badges[0]}
      </span>
      <span
        style={{ ["--r" as string]: "2deg", animationDelay: "-2s" }}
        className="float-slow absolute -bottom-4 right-8 hidden rounded-full border border-border-strong bg-popover px-3.5 py-1.5 text-[0.78rem] shadow-lg sm:inline-flex"
      >
        {q.badges[2]}
      </span>
      <span
        style={{ ["--r" as string]: "-1.5deg", animationDelay: "-4s" }}
        className="float-slow absolute -bottom-4 left-10 hidden rounded-full bg-warning px-3.5 py-1.5 text-[0.78rem] font-medium text-primary-foreground shadow-lg sm:inline-flex"
      >
        {q.badges[1]}
      </span>
    </div>
  );
}

export function Hero() {
  const { t } = useSite();
  const h = t.hero;

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container-fluid">
      <div className="grid gap-12 pb-14 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:pb-16 lg:pt-14">
        <div className="lg:col-span-7 lg:self-center lg:pr-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[0.95rem] font-medium text-foreground">
              <span className="h-px w-10 bg-primary" />
              {h.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display headline mt-7 text-[clamp(2.4rem,1.4rem+3.8vw,4.6rem)] font-bold leading-[0.95] text-balance">
              {h.titleLead}{" "}
              <span className="relative inline">
                <span className="font-serif-italic text-[1.06em] tracking-[-0.02em] text-primary">{h.titleEmphasis}</span>
              </span>
            </h1>
            <svg
              aria-hidden
              viewBox="0 0 400 20"
              preserveAspectRatio="none"
              className="mt-3 h-4 w-[min(26rem,70%)] text-primary/70"
            >
              <path
                pathLength={1}
                className="draw-line"
                d="M2 14 C 80 4, 160 18, 240 9 S 360 6, 398 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[clamp(1.1rem,1.5vw,1.3rem)] leading-relaxed text-muted-foreground">
              {h.sub}
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#certificacoes"
              className="group inline-flex items-center gap-2.5 rounded-full bg-primary py-3.5 pl-6 pr-5 font-medium text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              {h.ctaPrimary}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary-foreground/10 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
            <a
              href="#como-funciona"
              className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-foreground underline decoration-border-strong underline-offset-[6px] transition-colors hover:decoration-primary"
            >
              {h.ctaSecondary}
              <ArrowDown className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5 lg:pt-4">
          <QuizCard />
        </Reveal>
      </div>
      </div>
    </section>
  );
}
