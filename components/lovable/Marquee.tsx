"use client";

import { Pause, Play } from "lucide-react";

import { VENDOR_COLORS, VENDOR_FONTS, VENDORS } from "@/content/site";
import { useSite } from "@/lib/site-context";

function Track({ items, reverse, render }: { items: string[]; reverse?: boolean; render: (s: string, i: number) => React.ReactNode }) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_22%,black_78%,transparent)]">
      <div className="marquee-track flex shrink-0 items-center" data-reverse={reverse ? "true" : "false"}>
        {[...loop, ...loop].map((s, i) => render(s, i))}
      </div>
    </div>
  );
}

export function Marquee() {
  const { t, paused, togglePaused } = useSite();
  return (
    <section aria-label={VENDORS.join(", ")} className="relative border-y border-border py-6">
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
      {/* Faixa centralizada na largura do conteúdo (não de ponta a ponta) e sumindo aos poucos nas pontas,
          como a faixa de marcas da offsec.com (pedido do usuário, 17/11/2026). */}
      <div aria-hidden className="container-fluid space-y-4">
        <Track
          reverse
          items={VENDORS}
          render={(code, i) => (
            <span key={i} className="flex items-center">
              {/* Nome na cor da marca do fabricante; a Microsoft usa as quatro cores do logotipo */}
              <span
                className="mx-5 text-[clamp(1.6rem,3.2vw,2.6rem)] leading-none"
                style={{
                  fontFamily: VENDOR_FONTS[code]?.family,
                  fontWeight: VENDOR_FONTS[code]?.weight,
                  letterSpacing: VENDOR_FONTS[code]?.tracking,
                  ...(VENDOR_COLORS[code]?.startsWith("linear-gradient")
                    ? { backgroundImage: VENDOR_COLORS[code], WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
                    : { color: VENDOR_COLORS[code] }),
                }}
              >
                {code}
              </span>
              <span className="h-2 w-2 rotate-45 bg-primary" />
            </span>
          )}
        />
        <Track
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
