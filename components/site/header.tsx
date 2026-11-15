"use client"

import * as React from "react"
import { ChevronDown, Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useLang } from "@/lib/i18n"
import { MotionRestore } from "@/lib/motion"
import { CERTS, nav } from "@/lib/content"
import { cn } from "@/lib/utils"

function SoonTag({ available }: { available: boolean }) {
  const { t } = useLang()
  return (
    <span
      className={cn(
        "shrink-0 rounded-xl border px-[0.4rem] py-[0.15rem] font-mono text-[0.66rem] tracking-[0.04em] uppercase",
        available ? "border-success text-success" : "border-border text-muted-foreground"
      )}
    >
      {t(available ? nav.available : nav.soon)}
    </span>
  )
}

/** Nome da prova com o código (última palavra) inteiro: "SY0-701" nunca quebra no hífen. */
function CertName({ name }: { name: string }) {
  const i = name.lastIndexOf(" ")
  if (i < 0) return <span className="whitespace-nowrap">{name}</span>
  return (
    <span>
      {name.slice(0, i + 1)}
      <span className="whitespace-nowrap">{name.slice(i + 1)}</span>
    </span>
  )
}

function CertList({ onPick }: { onPick?: () => void }) {
  return (
    <ul className="flex flex-col">
      {CERTS.map((c) => {
        const available = c.status === "available" && c.href
        const row =
          "flex min-h-11 items-center justify-between gap-3 rounded-xl px-[0.8rem] py-[0.7rem] text-[0.86rem]"
        return (
          <li key={c.code}>
            {available ? (
              <a href={c.href} onClick={onPick} className={cn(row, "text-foreground no-underline transition-colors hover:bg-card")}>
                <CertName name={c.name} />
                <SoonTag available />
              </a>
            ) : (
              <div className={cn(row, "text-muted-foreground")}>
                <CertName name={c.name} />
                <SoonTag available={false} />
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export function SiteHeader() {
  const { t, toggle, lang } = useLang()
  const [certOpen, setCertOpen] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const dropRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setCertOpen(false)
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCertOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener("click", onDoc)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("click", onDoc)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  const langLabel = lang === "pt" ? "Mudar para inglês" : "Switch to Portuguese"

  return (
    <>
    <MotionRestore />
    <a
      href="#conteudo"
      className="sr-only z-50 bg-primary px-4 py-3 font-mono text-[0.8rem] font-bold text-primary-foreground uppercase focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-3"
    >
      {t(nav.skip)}
    </a>
    <header className="sticky top-0 z-40 border-b bg-background/88 backdrop-blur-[8px]">
      <div className="container-site relative flex items-center justify-between py-4">
        <a href="#top" className="inline-flex min-h-11 items-baseline gap-1.5 font-display text-[1.2rem] font-semibold tracking-[-0.02em] whitespace-nowrap no-underline" aria-label="The Lords Academy">
          <span className="font-serif text-[1.15em] font-normal tracking-normal text-muted-foreground italic">The</span> Lords Academy
        </a>

        <nav className="flex items-center gap-7 text-[0.92rem] max-[860px]:hidden" aria-label="Principal">
          {nav.links.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="text-muted-foreground no-underline transition-colors hover:text-foreground">
              {t(l.label)}
            </a>
          ))}
          <div className="relative" ref={dropRef}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={certOpen}
              aria-controls="cert-menu"
              onClick={() => setCertOpen((o) => !o)}
              className={cn(
                "inline-flex items-center gap-[0.35rem] text-muted-foreground transition-colors hover:text-foreground",
                certOpen && "text-foreground"
              )}
            >
              {t(nav.certsMenu)}
              <ChevronDown className={cn("size-3.5 transition-[rotate] duration-200", certOpen && "rotate-180")} aria-hidden="true" />
            </button>
            {certOpen ? (
              <div
                id="cert-menu"
                className="absolute top-[calc(100%+0.9rem)] left-1/2 z-50 w-[19rem] origin-top -translate-x-1/2 rounded-xl border bg-background p-2 shadow-[0_24px_50px_-20px_var(--shadow)] transition-[opacity,scale] duration-200 starting:scale-[0.97] starting:opacity-0"
              >
                <CertList onPick={() => setCertOpen(false)} />
              </div>
            ) : null}
          </div>
          <a href={nav.links[3].href} className="text-muted-foreground no-underline transition-colors hover:text-foreground">
            {t(nav.links[3].label)}
          </a>
        </nav>

        <div className="flex items-center gap-[0.9rem]">
          <button
            type="button"
            onClick={toggle}
            aria-label={langLabel}
            className="rounded-xl border px-[0.7rem] py-[0.45rem] font-mono text-[0.78rem] tracking-[0.05em] transition-colors hover:border-accent-2 hover:text-accent-2 max-[560px]:hidden"
          >
            {lang === "pt" ? "PT ⇄ EN" : "EN ⇄ PT"}
          </button>
          <Button
            variant="brandGhost"
            size="brandSm"
            nativeButton={false} render={<a href="#" title={t(nav.clientAreaTitle)} />}
            className="max-[860px]:hidden"
          >
            {t(nav.clientArea)}
          </Button>
          <Button variant="brand" size="brandSm" nativeButton={false} render={<a href="#certificacoes" />} className="max-[480px]:hidden">
            {t(nav.cta)}
          </Button>
          <button
            type="button"
            className="hidden size-11 items-center justify-end max-[860px]:inline-flex"
            aria-label={t(nav.openMenu)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>

        {mobileOpen ? (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex flex-col gap-4 border-b bg-background px-6 py-4 transition-[opacity,translate] duration-200 starting:-translate-y-1.5 starting:opacity-0 min-[861px]:hidden"
          >
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="flex min-h-11 items-center text-muted-foreground no-underline hover:text-foreground">
                {t(l.label)}
              </a>
            ))}
            <div>
              <span className="font-mono text-[0.7rem] tracking-[0.1em] text-muted-foreground uppercase">{t(nav.certsMenu)}</span>
              <div className="mt-2 -mx-[0.8rem]">
                <CertList onPick={() => setMobileOpen(false)} />
              </div>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={langLabel}
              className="min-h-11 w-fit rounded-xl border px-[0.7rem] py-[0.45rem] font-mono text-[0.78rem] tracking-[0.05em]"
            >
              {lang === "pt" ? "PT ⇄ EN" : "EN ⇄ PT"}
            </button>
            <Button variant="brand" size="brandSm" nativeButton={false} render={<a href="#certificacoes" onClick={() => setMobileOpen(false)} />} className="w-full justify-center">
              {t(nav.cta)}
            </Button>
          </div>
        ) : null}
      </div>
    </header>
    </>
  )
}
