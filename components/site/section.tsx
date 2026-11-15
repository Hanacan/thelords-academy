"use client"

import { cn } from "@/lib/utils"
import { useLang, type Bi } from "@/lib/i18n"

/** Seção com borda superior e rótulo #ancora (borda "label" escolhida em 11/11/2026). */
export function Section({
  id,
  className,
  children,
  tag = true,
}: {
  id?: string
  className?: string
  children: React.ReactNode
  tag?: boolean
}) {
  return (
    <section id={id} className={cn("relative border-t py-sec-pad", className)}>
      {tag && id ? (
        <span aria-hidden="true" className="section-tag">
          #{id}
        </span>
      ) : null}
      {children}
    </section>
  )
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("block font-mono text-[1.2rem] tracking-[0.08em] text-accent-2 uppercase", className)}>
      {children}
    </span>
  )
}

/** Cabeçalho padrão de seção: eyebrow opcional, h2 e lede. */
export function SectionHead({
  eyebrow,
  title,
  lede,
  titleClass,
}: {
  eyebrow?: Bi
  title: Bi
  lede?: Bi
  titleClass?: string
}) {
  const { t } = useLang()
  return (
    <>
      {eyebrow ? <Eyebrow>{t(eyebrow)}</Eyebrow> : null}
      <h2 className={cn("mt-gap-in max-w-[24ch] text-[2.2rem]", titleClass)}>{t(title)}</h2>
      {lede ? <p className="mt-4 max-w-[62ch] text-muted-foreground">{t(lede)}</p> : null}
    </>
  )
}
