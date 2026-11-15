"use client"

import * as React from "react"

export type Lang = "pt" | "en"
export type Bi = { pt: string; en: string }

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  t: (x: Bi) => string
}

const LangContext = React.createContext<Ctx | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>("pt")

  React.useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en-US"
    document.documentElement.setAttribute("data-lang", lang)
  }, [lang])

  const value = React.useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang((l) => (l === "pt" ? "en" : "pt")),
      t: (x) => x[lang],
    }),
    [lang]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang(): Ctx {
  const ctx = React.useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>")
  return ctx
}

/** Bilingual text node. Renders the string for the current language. */
export function T({ pt, en }: Bi) {
  const { t } = useLang()
  return <>{t({ pt, en })}</>
}
