"use client";

import { Catalog } from "@/components/lovable/Catalog";
import { Faq } from "@/components/lovable/Faq";
import { Footer } from "@/components/lovable/Footer";
import { Header, PromoBar } from "@/components/lovable/Header";
import { Hero } from "@/components/lovable/Hero";
import { HowItWorks } from "@/components/lovable/HowItWorks";
import { Marquee } from "@/components/lovable/Marquee";
import { Packages } from "@/components/lovable/Packages";
import { Quality } from "@/components/lovable/Quality";
import { SiteProvider, useSite } from "@/lib/site-context";
import { CodeRain } from "@/components/lovable/code-rain";
import { SmoothAnchors } from "@/components/lovable/SmoothAnchors";

/* Home portada da cópia feita no Lovable (lords-academy-site.json, versão 2.0, 15/11/2026). */
function Page() {
  const { t } = useSite();
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-50 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t.skip}
      </a>
      <CodeRain />
      <SmoothAnchors />
      <PromoBar />
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Quality />
        <Catalog />
        <HowItWorks />
        <Packages />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export function LovableHome() {
  return (
    <SiteProvider>
      <Page />
    </SiteProvider>
  );
}
