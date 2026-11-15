"use client"

import * as React from "react"
import { ArrowDown, Check, X } from "lucide-react"

import { useLang } from "@/lib/i18n"
import { useMotionPaused, usePrefersReducedMotion } from "@/lib/motion"
import { exam } from "@/lib/content"
import { cn } from "@/lib/utils"

const pad = (n: number) => String(n).padStart(2, "0")

/** Cronômetro do simulado. Parado com reduzir movimento ou com a pausa global. */
function Timer({ start }: { start: number }) {
  const reduced = usePrefersReducedMotion()
  const paused = useMotionPaused()
  const [secs, setSecs] = React.useState(start)
  React.useEffect(() => {
    if (reduced || paused) return
    const id = window.setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => window.clearInterval(id)
  }, [reduced, paused])
  return (
    <span className="tabular text-[0.82rem] font-bold text-primary" aria-hidden="true">
      {pad(Math.floor(secs / 60))}:{pad(secs % 60)}
    </span>
  )
}

/**
 * Tela de simulado de verdade dentro do cartão de admissão (o hero mostra o produto, não um clima).
 * Modo treino: dá para trocar a resposta; a explicação aparece na hora.
 */
export function ExamCard({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const { t } = useLang()
  const [picked, setPicked] = React.useState<number | null>(null)
  const correctIdx = exam.options.findIndex((o) => o.correct)
  const gotIt = picked !== null && exam.options[picked].correct

  return (
    <div
      style={style}
      className={cn("ticket-corner cut-16 relative overflow-hidden border bg-card shadow-[0_20px_50px_-25px_var(--shadow)]", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 bg-background px-6 py-[0.85rem] font-mono text-[0.68rem] tracking-[0.08em] whitespace-nowrap text-muted-foreground uppercase max-[420px]:px-4">
        <span>{t(exam.stub)}</span>
        <span className="flex items-center gap-2">
          <span>{t(exam.timerLabel)}</span>
          <Timer start={exam.timerStart} />
        </span>
      </div>
      <div className="ticket-perf" aria-hidden="true" />

      <div className="p-6 max-[420px]:p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[0.7rem] tracking-[0.08em] whitespace-nowrap uppercase">
          <span className="text-muted-foreground">{t(exam.counter)}</span>
          <span className="text-accent-2">{t(exam.domain)}</span>
        </div>
        <div
          className="mt-3 h-1 bg-muted"
          role="progressbar"
          aria-label={t(exam.progressLabel)}
          aria-valuemin={0}
          aria-valuemax={exam.total}
          aria-valuenow={exam.current}
        >
          <div className="h-full bg-progress" style={{ width: `${(exam.current / exam.total) * 100}%` }} />
        </div>

        <p className="mt-5 text-[1.05rem] leading-snug">{t(exam.stem)}</p>

        <div role="group" aria-label={t(exam.optionsLabel)} className="mt-4 flex flex-col gap-2">
          {exam.options.map((o, i) => {
            const isPicked = picked === i
            const showRight = picked !== null && (isPicked ? o.correct : i === correctIdx && !gotIt)
            const showWrong = isPicked && !o.correct
            return (
              <button
                key={o.letter}
                type="button"
                aria-pressed={isPicked}
                onClick={() => setPicked(i)}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-2xl border px-3 py-[0.6rem] text-left text-[0.95rem]",
                  "transition-[border-color,background-color,scale] duration-150 hover:border-accent-2 active:scale-[0.99]",
                  showRight && "border-success bg-success/[0.12]",
                  showWrong && "border-destructive bg-destructive/10"
                )}
              >
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border font-mono text-[0.72rem]", showRight ? "border-success bg-success text-[#06210F]" : showWrong ? "border-destructive bg-destructive text-[#2a0606]" : "text-muted-foreground")}>
                  {showRight ? <Check className="size-3.5" strokeWidth={3} aria-hidden="true" /> : showWrong ? <X className="size-3.5" strokeWidth={3} aria-hidden="true" /> : o.letter}
                </span>
                <span>{t(o.text)}</span>
              </button>
            )
          })}
        </div>

        {/* Região viva montada desde o início (com a dica); a troca pela explicação é anunciada */}
        <div aria-live="polite" className="mt-3 min-h-[3.4rem] text-[0.86rem] text-muted-foreground">
          {picked !== null ? (
            <p key={picked} className="enter-feedback">
              <b className={gotIt ? "text-success" : "text-destructive"}>{t(gotIt ? exam.right : exam.wrong)}</b> {t(exam.why)}
            </p>
          ) : (
            <p className="font-mono text-[0.76rem]">{t(exam.hint)}</p>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-dashed pt-3 font-mono text-[0.7rem] tracking-[0.06em] uppercase">
          <span className="text-muted-foreground">{t(exam.mode)}</span>
          <a href="#como-funciona" className="group/more inline-flex min-h-11 items-center gap-1.5 font-sans text-[0.9rem] font-medium tracking-normal text-accent-2 normal-case no-underline transition-colors hover:text-foreground">
            {t(exam.more)}
            <ArrowDown className="size-3.5 transition-[translate] duration-200 group-hover/more:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
