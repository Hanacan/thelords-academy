import type { Metadata } from "next"
import { Bricolage_Grotesque, Inter_Tight, Geist_Mono } from "next/font/google"

import "./globals.css"
import { LanguageProvider } from "@/lib/i18n"
import { cn } from "@/lib/utils"

// Fontes auto-hospedadas pelo next/font (nada vai ao Google em producao).
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz"],
})
const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
})
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "The Lords Academy | Certificações internacionais de segurança e TI",
  description:
    "Resumos, simulados cronometrados e PBQs interativas para as principais certificações do mercado, em PT-BR e EN-US, organizados pelos objetivos oficiais de cada prova.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={cn("dark antialiased", display.variable, sans.variable, mono.variable)}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
