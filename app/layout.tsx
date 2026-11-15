import type { Metadata } from "next"
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

// Fontes auto-hospedadas pelo next/font (nada vai ao Google em producao), as mesmas da cópia.
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", axes: ["opsz", "wdth"] })
const sans = Geist({ subsets: ["latin"], variable: "--font-geist" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" })

export const metadata: Metadata = {
  title: "The Lords Academy | Certificações internacionais de segurança e TI",
  description:
    "Resumos, simulados cronometrados e PBQs interativas para as principais certificações do mercado, em PT-BR e EN-US, organizados pelos objetivos oficiais de cada prova.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={cn("dark", display.variable, sans.variable, serif.variable, mono.variable)}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
