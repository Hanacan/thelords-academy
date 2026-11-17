"use client";

import { ArrowUpRight, Search, Clock } from "lucide-react";
import { useMemo, useState } from "react";

import { CERTS, filterCerts, type CertGroup, type CertStatus, type Certifier } from "@/content/site";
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
          <div className="mt-6 space-y-6">
            {GROUPS.map((g) => {
              const rows = results.filter((r) => r.group === g);
              if (!rows.length) return null;
              return (
                <div key={g} className="frame overflow-hidden rounded-[1.75rem] bg-background">
                  <div className="flex items-center justify-between gap-4 border-b border-border-strong bg-surface/50 px-6 py-3.5">
                    <h3 className="font-display text-[1.6rem] font-semibold leading-tight">{c.groups[g]}</h3>
                    <span className="label-caps text-faint">{String(rows.length).padStart(2, "0")}</span>
                  </div>
                  <ul>
                    {rows.map((cert, i) => {
                      const available = cert.status === "available";
                      const Row = available ? "a" : "div";
                      return (
                        <Reveal as="li" key={cert.code} delay={i * 60} className="border-b border-border last:border-b-0">
                          <Row
                            {...(available ? { href: cert.href } : {})}
                            className={cn(
                              "group grid grid-cols-1 items-center gap-x-6 gap-y-3 px-6 py-5 transition-[padding,background-color] duration-500 sm:grid-cols-[minmax(0,1fr)_auto]",
                              available && "hover:bg-surface/60 hover:pl-9",
                            )}
                          >
                            {/* Nome completo em destaque (pedido do usuário, 17/11/2026): "CompTIA Security+ SY0-701"
                                chama mais atenção que o código sozinho. O código fecha a linha em peso menor. */}
                            <span
                              className={cn(
                                "font-display min-w-0 text-[clamp(1.45rem,1.1rem+1.5vw,2.25rem)] leading-tight font-bold text-pretty",
                                available ? "text-foreground group-hover:text-primary" : "text-faint",
                              )}
                            >
                              {productName(cert)}{" "}
                              <span className={cn("font-medium whitespace-nowrap", available ? "text-primary" : "text-faint")}>
                                {cert.code}
                              </span>
                            </span>
                            {available ? (
                              <span className="flex items-center gap-4 justify-self-start sm:justify-self-auto">
                                <span className="hidden items-center gap-2 text-[0.82rem] text-success sm:flex">
                                  <span className="h-2 w-2 rounded-full bg-success" /> {c.statusAvailable}
                                </span>
                                <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[0.85rem] font-medium text-primary-foreground transition-transform duration-300 group-hover:-translate-y-0.5">
                                  {c.action}
                                  <ArrowUpRight className="h-4 w-4" />
                                </span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 justify-self-start sm:justify-self-auto rounded-full border border-dashed border-border-strong px-3 py-1.5 text-[0.82rem] whitespace-nowrap text-muted-foreground">
                                <Clock className="h-3.5 w-3.5" aria-hidden /> {c.statusSoon}
                              </span>
                            )}
                          </Row>
                        </Reveal>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
