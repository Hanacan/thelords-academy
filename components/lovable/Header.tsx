"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CERTS } from "@/content/site";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

export function Wordmark({ className }: { className?: string }) {
  return (
    <a href="#top" className={cn("group inline-flex items-baseline gap-1.5 leading-none", className)}>
      <span className="font-serif-italic text-[1.35rem] text-muted-foreground transition-colors group-hover:text-primary">
        The
      </span>
      <span className="font-display text-[1.15rem] font-bold tracking-[-0.02em]">Lords Academy</span>
    </a>
  );
}

export function PromoBar() {
  const { t } = useSite();
  return (
    <div className="relative z-50 bg-promo text-promo-foreground">
      <div className="container-fluid flex h-9 items-center justify-center gap-3 text-[0.8rem]">
        <span className="sr-only">{t.bf.sr}</span>
        <span aria-hidden className="flex items-center gap-3">
          <span className="font-display font-bold uppercase tracking-[0.04em]">{t.bf.label}</span>
          <span className="h-1 w-1 rounded-full bg-promo-foreground/70" />
          <span className="font-mono font-medium">{t.bf.date}</span>
          <span className="hidden opacity-80 sm:inline">· {t.bf.sr}</span>
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const { t, toggleLang } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [certsOpen, setCertsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const available = CERTS.filter((c) => c.status === "available");
  const links = [
    { href: "#top", label: t.nav.home },
    { href: "#como-funciona", label: t.nav.how },
    { href: "#pacotes", label: t.nav.packages },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled ? "border-b border-border bg-background/75 backdrop-blur-xl" : "border-b border-transparent",
      )}
    >
      <div className="container-fluid flex h-[4.5rem] items-center justify-between gap-6">
        <Wordmark />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <div className="relative" onMouseLeave={() => setCertsOpen(false)}>
            <button
              type="button"
              aria-expanded={certsOpen}
              onClick={() => setCertsOpen((v) => !v)}
              onMouseEnter={() => setCertsOpen(true)}
              className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.certs}
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", certsOpen && "rotate-180")} />
            </button>
            <div
              className={cn(
                "absolute left-1/2 top-full w-80 -translate-x-1/2 pt-2 transition-all duration-300",
                certsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
              )}
            >
              <div className="overflow-hidden rounded-2xl border border-border-strong bg-popover p-1.5 shadow-2xl">
                {available.map((c) => (
                  <a
                    key={c.code}
                    href={c.href}
                    className="flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-surface-2"
                  >
                    <span className="text-[0.92rem]">{c.name}</span>
                    <span className="label-caps text-success">{t.availableTag}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <a
            href="#faq"
            className="rounded-full px-3.5 py-2 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full px-3 py-2 font-mono text-[0.75rem] text-muted-foreground transition-colors hover:text-foreground"
          >
            {t.langToggle}
          </button>
          <a
            href="#"
            className="hidden rounded-full px-3.5 py-2 text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
          >
            {t.clientArea}
          </a>
          <a
            href="#certificacoes"
            className="hidden rounded-full bg-foreground px-5 py-2.5 text-[0.9rem] font-medium text-background transition-colors hover:bg-primary sm:inline-flex"
          >
            {t.cta}
          </a>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-border-strong lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl transition-[grid-template-rows] duration-500 lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr] border-transparent",
        )}
      >
        <div className="min-h-0">
          <nav className="container-fluid flex flex-col gap-1 py-6" aria-label="Menu">
            {[...links, { href: "#certificacoes", label: t.nav.certs }, { href: "#faq", label: t.nav.faq }].map((l) => (
              <a
                key={l.href + l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display py-2 text-2xl font-semibold"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              {available.map((c) => (
                <a key={c.code} href={c.href} className="flex items-center justify-between py-1.5 text-muted-foreground">
                  {c.name}
                  <span className="label-caps text-success">{t.availableTag}</span>
                </a>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <a href="#" className="rounded-full border border-border-strong px-5 py-2.5 text-sm">
                {t.clientArea}
              </a>
              <a
                href="#certificacoes"
                onClick={() => setOpen(false)}
                className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                {t.cta}
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
