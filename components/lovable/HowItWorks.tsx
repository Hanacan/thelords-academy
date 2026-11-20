"use client";

import Image from "next/image";
import { Check, X } from "lucide-react";
import { useRef, useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

type Tab = "summaries" | "explained" | "exams" | "pbqs";
const TABS: Tab[] = ["summaries", "explained", "exams", "pbqs"];

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  const { lang, toggleLang } = useSite();
  return (
    <div className="frame overflow-hidden rounded-[1.75rem] bg-background">
      <div className="flex items-center justify-between gap-4 border-b border-border-strong bg-surface/50 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2" />
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2" />
          </span>
          <span className="label-caps text-muted-foreground">{title}</span>
        </div>
        <div className="flex rounded-full bg-surface p-0.5 font-mono text-[0.68rem]">
          {(["pt", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => lang !== l && toggleLang()}
              className={cn(
                "rounded-full px-2.5 py-1 transition-colors",
                lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l === "pt" ? "PT-BR" : "EN-US"}
            </button>
          ))}
        </div>
      </div>
      <div className="bg-surface/60 p-5 sm:p-7">{children}</div>
    </div>
  );
}

function Summaries() {
  const { t } = useSite();
  const h = t.how;
  return (
    <div className="grid gap-6 md:grid-cols-[13rem_1fr]">
      <ul className="space-y-1">
        {h.chapters.map((ch, i) => (
          <li
            key={ch}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2 font-mono text-[0.8rem]",
              i === 1 ? "bg-surface-2 text-foreground" : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "grid h-4 w-4 place-items-center rounded-[5px] border",
                i === 0 ? "border-warning bg-warning text-primary-foreground" : "border-border-strong",
              )}
            >
              {i === 0 ? <Check className="h-3 w-3" /> : null}
            </span>
            {ch}
          </li>
        ))}
      </ul>
      <div>
        <h4 className="font-display text-[1.4rem] font-semibold">{h.chapterTitle}</h4>
        <p className="mt-3 leading-relaxed text-muted-foreground">{h.chapterBody}</p>
        <div className="mt-6 h-1 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full w-[38%] rounded-full bg-warning" />
        </div>
        <p className="label-caps mt-3 text-faint">{h.progress}</p>
      </div>
    </div>
  );
}

/** Resumo Explicado (pedido do usuário, 20/11/2026): miniaturas de três páginas reais do resumo da CySA+.
 *  Cada uma abre num <dialog> em tamanho de leitura (Esc ou clique fora fecha, o foco volta à miniatura). */
const TILT = ["-rotate-2", "rotate-0", "rotate-2"];

function Explained() {
  const { t } = useSite();
  const h = t.how;
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const page = open === null ? null : h.pages[open];

  return (
    <div>
      <ul className="grid grid-cols-3 gap-3 sm:gap-6">
        {h.pages.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              aria-label={`${h.pageOpen}: ${p.label}`}
              onClick={() => {
                setOpen(i);
                dialogRef.current?.showModal();
              }}
              className="group block w-full text-left"
            >
              <span
                className={cn(
                  "block overflow-hidden rounded-[4px] bg-white shadow-[0_18px_34px_-18px_oklch(0_0_0/0.75)] ring-1 ring-black/10 transition-[translate,rotate,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:shadow-[0_26px_40px_-18px_oklch(0_0_0/0.8)]",
                  TILT[i % TILT.length],
                )}
              >
                <Image
                  src={p.src}
                  width={p.w}
                  height={p.h}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 220px, 30vw"
                  className="block aspect-square h-auto w-full object-cover object-top"
                />
              </span>
              <span className="label-caps mt-3 block text-faint transition-colors group-hover:text-foreground">{p.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-[0.88rem] text-muted-foreground">{h.pagesHint}</p>

      <dialog
        ref={dialogRef}
        aria-label={page?.label}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto max-h-[92svh] w-[min(92vw,760px)] max-w-none overflow-auto rounded-[6px] bg-white p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        {page ? (
          <div>
            <div className="sticky top-0 z-10 flex h-0 justify-end">
              <button
                type="button"
                aria-label={h.pageClose}
                onClick={() => dialogRef.current?.close()}
                className="mt-3 mr-3 grid h-10 w-10 shrink-0 place-items-center rounded-[6px] bg-background text-foreground shadow-lg transition-[scale] duration-150 active:scale-[0.95]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <Image src={page.src} width={page.w} height={page.h} alt={page.alt} sizes="760px" className="block h-auto w-full" />
          </div>
        ) : null}
      </dialog>
    </div>
  );
}

function Exams() {
  const { t } = useSite();
  const h = t.how;
  const q = t.quality;
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="label-caps text-faint">{h.examProgress}</span>
        <span className="label-caps text-faint">
          {h.examTime} <span className="ml-1 text-[0.85rem] font-semibold text-primary">42:18</span>
        </span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full w-[65%] rounded-full bg-warning" />
      </div>
      <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed">{q.question}</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <li key={o} className="flex items-center gap-3 rounded-2xl border border-border-strong bg-background/50 px-4 py-3 text-[0.92rem]">
            <span className="font-mono text-[0.75rem] text-faint">{String.fromCharCode(65 + i)}</span>
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Pbqs() {
  const { t } = useSite();
  const h = t.how;
  return (
    <div className="grid gap-3">
      <div className="rounded-2xl border border-border bg-background p-4 font-mono text-[0.75rem] leading-[1.9]">
        <div className="mb-2 flex justify-between text-faint">
          <span className="label-caps">{h.terminal}</span>
          <span className="label-caps">/var/log</span>
        </div>
        <div>
          <span className="text-success">aluno@simulado:~$</span> grep -c &quot;Failed password&quot; auth.log
        </div>
        <div className="text-muted-foreground">47</div>
        <div className="break-all">
          <span className="text-success">aluno@simulado:~$</span> grep &quot;Failed&quot; auth.log | awk &apos;{"{"}print $NF{"}"}&apos; | sort | uniq -c
        </div>
        <pre className="text-muted-foreground">{`     21 203.0.113.44\n     17 198.51.100.9\n      9 192.0.2.77`}</pre>
        <div>
          <span className="text-success">aluno@simulado:~$</span>{" "}
          <span className="caret inline-block h-3 w-1.5 translate-y-0.5 bg-primary" />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <figure className="rounded-2xl border border-border bg-background p-4">
          <svg viewBox="0 0 160 80" className="h-20 w-full" aria-hidden>
            <g stroke="var(--color-border-strong)" strokeWidth="1.2" fill="none">
              <path d="M40 40 L80 18 L120 40 L80 62 Z" />
            </g>
            <rect x="66" y="8" width="28" height="18" rx="4" fill="var(--color-accent)" stroke="var(--color-primary)" />
            <rect x="24" y="31" width="28" height="18" rx="4" fill="var(--color-surface-2)" />
            <rect x="108" y="31" width="28" height="18" rx="4" fill="var(--color-surface-2)" />
            <rect x="66" y="54" width="28" height="18" rx="4" fill="var(--color-surface-2)" />
          </svg>
          <figcaption className="label-caps mt-3 text-faint">{h.topology}</figcaption>
        </figure>
        <figure className="rounded-2xl border border-border bg-background p-4">
          <div className="flex flex-wrap gap-1.5 font-mono text-[0.68rem]">
            {["phishing", "DDoS", "ransomware"].map((x) => (
              <span key={x} className="rounded-md bg-primary px-2 py-1 text-primary-foreground">
                {x}
              </span>
            ))}
            {["engenharia social", "disponibilidade"].map((x) => (
              <span key={x} className="rounded-md border border-dashed border-border-strong px-2 py-1 text-muted-foreground">
                {x}
              </span>
            ))}
          </div>
          <figcaption className="label-caps mt-3 text-faint">{h.dragDrop}</figcaption>
        </figure>
        <figure className="rounded-2xl border border-border bg-background p-4">
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1.5 font-mono text-[0.7rem]">
            {[
              ["Ação", "Deny"],
              ["Porta", "23"],
              ["Origem", "Any"],
            ].map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="rounded-md bg-surface-2 px-2 py-1">{v}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="label-caps mt-3 text-faint">{h.config}</figcaption>
        </figure>
      </div>
    </div>
  );
}

export function HowItWorks() {
  const { t } = useSite();
  const h = t.how;
  const [tab, setTab] = useState<Tab>("summaries");
  const current = h.tabs[tab];

  return (
    <section id="como-funciona" className="py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead index="03" kicker={t.nav.how} title={h.title} />

        <Reveal className="mt-12">
          <div role="tablist" className="frame grid grid-cols-2 gap-1 rounded-[1.4rem] bg-surface p-1 sm:inline-flex sm:gap-0 sm:rounded-full">
            {TABS.map((key) => (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-[0.95rem] transition-colors duration-300 max-[380px]:px-3.5 max-[380px]:text-[0.88rem]",
                  tab === key ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {h.tabs[key].label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="frame rounded-[1.75rem] bg-surface p-7 sm:p-8 lg:col-span-4">
            <p className="label-caps mb-5 border-b border-border pb-4 text-primary">{current.label}</p>
            <p
              key={tab}
              className="font-display animate-in fade-in slide-in-from-bottom-2 text-[clamp(1.6rem,2.4vw,2.1rem)] font-medium leading-[1.15] duration-700"
            >
              {current.lead}
            </p>
          </div>
          <div className="lg:col-span-8">
            <div key={tab} className="corner-marks animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Window title={current.header}>
                {tab === "summaries" ? (
                  <Summaries />
                ) : tab === "explained" ? (
                  <Explained />
                ) : tab === "exams" ? (
                  <Exams />
                ) : (
                  <Pbqs />
                )}
              </Window>
            </div>
          </div>
        </div>

        {/* Comparativo: veio de Pacotes (pedido do usuário, 17/11/2026) e ganhou o Resumo Completo, nosso diferencial.
            Quatro quadros: dois por linha no tablet, quatro no desktop largo, sem quadro sobrando sozinho. */}
        <ul className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {h.compare.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 90} className="frame flex flex-col rounded-[1.75rem] bg-surface p-7">
              <h3 className="font-display text-[clamp(1.6rem,1.3rem+0.8vw,2rem)] leading-tight font-semibold text-balance text-success xl:min-h-[2lh]">
                {c.title}
              </h3>
              <dl className="mt-5 space-y-4 border-t border-border pt-5">
                <div>
                  <dt className="text-[0.8rem] text-faint">{h.oldWay}</dt>
                  <dd className="mt-1 text-muted-foreground line-through decoration-faint">{c.old}</dd>
                </div>
                <div>
                  <dt className="text-[0.8rem] text-faint">{h.ourWay}</dt>
                  <dd className="mt-1 text-[1.05rem] leading-snug text-pretty">{c.ours}</dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
