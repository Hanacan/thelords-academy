"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { COPY, type Lang, type SiteCopy } from "@/content/site";

interface SiteState {
  lang: Lang;
  t: SiteCopy;
  toggleLang: () => void;
  paused: boolean;
  togglePaused: () => void;
}

const SiteContext = createContext<SiteState | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const [paused, setPaused] = useState(false);

  // Lê preferências do navegador só depois de montar, para o HTML do servidor e do cliente baterem.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = window.localStorage.getItem("tla-lang");
    if (saved === "en" || saved === "pt") setLang(saved);
    // Animações sempre ligadas ao abrir, mesmo com "reduzir movimento" no sistema (pedido do usuário, 15/11/2026).
    // Quem quiser parar usa o botão "Pausar animações" (WCAG 2.2.2).
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en-US";
    window.localStorage.setItem("tla-lang", lang);
  }, [lang]);

  return (
    <SiteContext.Provider
      value={{
        lang,
        t: COPY[lang],
        toggleLang: () => setLang((l) => (l === "pt" ? "en" : "pt")),
        paused,
        togglePaused: () => setPaused((p) => !p),
      }}
    >
      <div data-paused={paused ? "true" : "false"} className="contents">
        {children}
      </div>
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
