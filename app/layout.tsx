import type { Metadata } from "next"
import { Archivo, Instrument_Serif, Noto_Sans, Noto_Sans_Display, Noto_Sans_Mono, Nunito, Open_Sans, Poppins, Quicksand, Source_Sans_3 } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

// Fontes auto-hospedadas pelo next/font (nada vai ao Google em produção).
// Tipografia reta e sem serifa, uma família só (pedido do usuário, 15/11/2026): Noto Sans no texto,
// Noto Sans Display nos títulos, Noto Sans Mono na interface do produto. Hierarquia por tamanho e peso.
const display = Noto_Sans_Display({ subsets: ["latin"], variable: "--font-noto-display", axes: ["wdth"] })
const sans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto" })
const mono = Noto_Sans_Mono({ subsets: ["latin"], variable: "--font-noto-mono" })
// Faixa de fabricantes: fontes livres no mesmo estilo de cada marca (lembram, sem recriar o logotipo).
// Um peso cada e sem preload, para não atrasar o carregamento.
const vComptia = Quicksand({ subsets: ["latin"], weight: "600", variable: "--font-v-comptia", preload: false })
const vIsc = Poppins({ subsets: ["latin"], weight: "700", variable: "--font-v-isc", preload: false })
const vCisco = Source_Sans_3({ subsets: ["latin"], weight: "600", variable: "--font-v-cisco", preload: false })
const vMicrosoft = Open_Sans({ subsets: ["latin"], weight: "600", variable: "--font-v-microsoft", preload: false })
const vAmazon = Archivo({ subsets: ["latin"], weight: "700", variable: "--font-v-amazon", preload: false })
const vVeeam = Nunito({ subsets: ["latin"], weight: "800", variable: "--font-v-veeam", preload: false })
const vendorFonts = [vComptia, vIsc, vCisco, vMicrosoft, vAmazon, vVeeam].map((f) => f.variable)
// Exceção: só o "The" da marca (cabeçalho e rodapé) continua neste itálico, por decisão do usuário.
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
      className={cn("dark", display.variable, sans.variable, serif.variable, mono.variable, ...vendorFonts)}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
