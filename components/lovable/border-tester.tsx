"use client";

import { useEffect, useState } from "react";

import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/cn-merge";

/*
 * TEMPORÁRIO (15/11/2026): seletor para testar estilos de borda dos painéis ao vivo.
 * Quando o usuário escolher, o estilo vira regra fixa em globals.css e este componente sai da página.
 */
const OPTIONS = [
  { id: "atual", pt: "Atual", en: "Current" },
  { id: "colchetes", pt: "Colchetes", en: "Brackets" },
  { id: "chanfro", pt: "Chanfro", en: "Chamfer" },
  { id: "circuito", pt: "Circuito", en: "Circuit" },
] as const;

type Option = (typeof OPTIONS)[number]["id"];

export function BorderTester() {
  const { lang } = useSite();
  const [choice, setChoice] = useState<Option>("atual");

  // Lê a escolha salva depois de montar, para o HTML do servidor e do cliente baterem.
  useEffect(() => {
    const saved = window.localStorage.getItem("tla-borda") as Option | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && OPTIONS.some((o) => o.id === saved)) setChoice(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (choice === "atual") delete root.dataset.borda;
    else root.dataset.borda = choice;
    window.localStorage.setItem("tla-borda", choice);
  }, [choice]);

  return (
    <div
      role="group"
      aria-label={lang === "pt" ? "Testar estilo de borda" : "Try border style"}
      className="fixed bottom-4 left-1/2 z-[90] flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-border-strong bg-background/90 p-1 text-[0.85rem] shadow-2xl backdrop-blur-md"
    >
      <span className="px-3 text-muted-foreground max-sm:hidden">{lang === "pt" ? "Borda" : "Border"}</span>
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={choice === o.id}
          onClick={() => setChoice(o.id)}
          className={cn(
            "min-h-9 shrink-0 rounded-full px-3.5 transition-colors max-sm:px-3",
            choice === o.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-surface-2",
          )}
        >
          {o[lang]}
        </button>
      ))}
    </div>
  );
}
