"use client";

import { ArrowUpRight, Clock, Cloud, Network, Search, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

import { CERTS, filterCerts, VENDOR_COLORS, VENDOR_FONTS, type CertGroup, type CertStatus, type Certifier } from "@/content/site";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const CERTIFIERS: Certifier[] = ["CompTIA", "Cisco", "Microsoft", "Veeam"];
const GROUPS: CertGroup[] = ["security", "network", "cloud"];

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-[0.88rem] transition-colors duration-300",
        active ? "bg-foreground text-background" : "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

/** Nome do produto sem o código (o código aparece ao lado, em peso menor). */
const productName = (cert: { name: string; code: string }) =>
  cert.name.replace(/\s*\(.*\)$/, "").replace(` ${cert.code}`, "")

const GROUP_ICON: Record<CertGroup, typeof ShieldCheck> = { security: ShieldCheck, network: Network, cloud: Cloud };

/** Cor suave do fabricante (a mesma da faixa). A Microsoft tem quatro cores: o cartão usa o azul delas. */
const vendorTint = (v: string) => {
  const c = VENDOR_COLORS[v] ?? "var(--color-primary)";
  return c.startsWith("linear-gradient") ? "#6BA6CE" : c;
};

/**
 * Emblema do cartão (arte nossa, sem copiar a da OffSec): o ícone do tipo de prova dentro de um anel,
 * com três nós de circuito ligados a ele. Tingido com a cor do fabricante.
 */
function Emblem({ group }: { group: CertGroup }) {
  const Icon = GROUP_ICON[group];
  return (
    <span className="relative grid h-28 w-28 place-items-center transition-[scale] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]">
      <svg aria-hidden viewBox="0 0 112 112" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor">
        <circle cx="56" cy="56" r="38" strokeWidth="1.5" strokeOpacity="0.55" />
        <circle cx="56" cy="56" r="50" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="2 5" />
        <path d="M86 33 L100 24 M24 88 L12 100 M94 66 L108 70" strokeWidth="1.5" strokeOpacity="0.6" strokeLinecap="round" />
        <circle cx="100" cy="24" r="3.5" fill="currentColor" stroke="none" />
        <circle cx="12" cy="100" r="3.5" fill="currentColor" stroke="none" />
        <circle cx="108" cy="70" r="2.5" fill="currentColor" stroke="none" />
      </svg>
      <Icon aria-hidden className="h-11 w-11" strokeWidth={1.6} />
    </span>
  );
}

export function Catalog() {
  const { t } = useSite();
  const c = t.catalog;
  const [query, setQuery] = useState("");
  const [certifier, setCertifier] = useState<Certifier | "all">("all");
  const [status, setStatus] = useState<CertStatus | "all">("all");

  const results = useMemo(() => filterCerts(CERTS, { query, certifier, status }), [query, certifier, status]);

  const clear = () => {
    setQuery("");
    setCertifier("all");
    setStatus("all");
  };

  return (
    <section id="certificacoes" className="relative bg-surface py-[clamp(3.5rem,6.5vw,6rem)]">
      <div className="container-fluid">
        <SectionHead index="02" kicker={c.kicker} title={c.title} />

        <Reveal className="frame mt-10 flex flex-col gap-5 rounded-[1.75rem] bg-background p-3 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex flex-1 items-center gap-3 rounded-full border border-border bg-surface px-5 py-3 lg:max-w-sm">
            <Search className="h-4 w-4 text-faint" />
            <span className="sr-only">{c.searchLabel}</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={c.searchPlaceholder}
              className="w-full bg-transparent font-mono text-[0.88rem] outline-none placeholder:text-faint"
            />
          </label>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 px-2">
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label={c.certifierLabel}>
              <span className="mr-2 text-[0.8rem] text-faint">{c.certifierLabel}</span>
              <Chip active={certifier === "all"} onClick={() => setCertifier("all")}>
                {c.all}
              </Chip>
              {CERTIFIERS.map((name) => (
                <Chip key={name} active={certifier === name} onClick={() => setCertifier(name)}>
                  {name}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1" role="group" aria-label={c.statusLabel}>
              <span className="mr-2 text-[0.8rem] text-faint">{c.statusLabel}</span>
              <Chip active={status === "all"} onClick={() => setStatus("all")}>
                {c.all}
              </Chip>
              <Chip active={status === "available"} onClick={() => setStatus("available")}>
                {c.available}
              </Chip>
              <Chip active={status === "soon"} onClick={() => setStatus("soon")}>
                {c.soon}
              </Chip>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[0.85rem]">
          <p className="font-mono text-muted-foreground" aria-live="polite">
            {c.count(results.length, CERTS.length)}
          </p>
          <div className="flex items-center gap-5 text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" /> {c.legendAvailable}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full border border-faint" /> {c.legendSoon}
            </span>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-border-strong px-8 py-14 text-center">
            <p className="mx-auto max-w-md text-muted-foreground">{c.empty}</p>
            <button
              type="button"
              onClick={clear}
              className="mt-6 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
            >
              {c.clear}
            </button>
          </div>
        ) : (
          // Grade de cartões no lugar das tabelas (pedido do usuário, 17/11/2026, referência offsec.com/courses):
          // arte no topo, nome completo grande e o código numa etiqueta. Ordem: segurança, redes, nuvem.
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...results]
              .sort((x, y) => GROUPS.indexOf(x.group) - GROUPS.indexOf(y.group))
              .map((cert, i) => {
                const available = cert.status === "available";
                const Card = available ? "a" : "div";
                const tint = vendorTint(cert.certifier);
                const font = VENDOR_FONTS[cert.certifier];
                return (
                  <Reveal as="li" key={cert.code} delay={(i % 3) * 60} className="flex">
                    <Card
                      {...(available ? { href: cert.href } : {})}
                      className={cn(
                        "group frame flex w-full flex-col overflow-hidden rounded-[1.5rem] bg-background",
                        "transition-[translate,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
                        available && "hover:-translate-y-0.5 hover:border-primary/60",
                      )}
                    >
                      {/* Arte: brilho na cor do fabricante, emblema do tipo de prova e o fabricante na fonte da marca */}
                      <div
                        className={cn("relative flex aspect-[16/8] items-center justify-center border-b border-border", !available && "opacity-70 saturate-[0.35]")}
                        style={{
                          color: tint,
                          backgroundImage: `radial-gradient(120% 90% at 85% 0%, color-mix(in oklab, ${tint} 28%, transparent), transparent 60%), linear-gradient(135deg, color-mix(in oklab, ${tint} 10%, transparent), transparent 55%)`,
                        }}
                      >
                        <span
                          aria-hidden
                          className="absolute top-4 left-5 text-[1.05rem] leading-none"
                          style={{ fontFamily: font?.family, fontWeight: font?.weight, letterSpacing: font?.tracking }}
                        >
                          {cert.certifier}
                        </span>
                        <span className="label-caps absolute top-4 right-5 text-faint">{c.groups[cert.group]}</span>
                        <Emblem group={cert.group} />
                      </div>

                      <div className="flex flex-1 flex-col gap-4 p-6">
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            className={cn(
                              "font-display min-w-0 text-[clamp(1.45rem,1.2rem+0.8vw,1.85rem)] leading-tight font-bold text-pretty transition-colors",
                              available ? "text-foreground group-hover:text-primary" : "text-faint",
                            )}
                          >
                            {productName(cert)}
                          </h3>
                          <span
                            className={cn(
                              "mt-1 shrink-0 rounded-md border px-2 py-1 font-mono text-[0.8rem] font-medium whitespace-nowrap",
                              available ? "border-primary/70 text-primary" : "border-dashed border-border-strong text-faint",
                            )}
                          >
                            {cert.code}
                          </span>
                        </div>
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[0.85rem]">
                          {available ? (
                            <>
                              <span className="flex items-center gap-2 whitespace-nowrap text-success">
                                <span className="h-2 w-2 rounded-full bg-success" /> {c.statusAvailable}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap text-primary">
                                {c.action}
                                <ArrowUpRight className="h-4 w-4 transition-[translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </span>
                            </>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border-strong px-3 py-1.5 whitespace-nowrap text-muted-foreground">
                              <Clock className="h-3.5 w-3.5" aria-hidden /> {c.statusSoon}
                            </span>
                          )}
                        </div>
                      </div>
                    </Card>
                  </Reveal>
                );
              })}
          </ul>
        )}
      </div>
    </section>
  );
}
