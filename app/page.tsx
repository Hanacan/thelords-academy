import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Quality } from "@/components/site/quality"
import { Catalog } from "@/components/site/catalog"
import { Showcase } from "@/components/site/showcase"
import { ExamMap } from "@/components/site/exam-map"
import { Packages } from "@/components/site/packages"
import { CtaBanner, Faq, SiteFooter } from "@/components/site/rest"

/*
 * Home enxuta (15/11/2026): 8 seções, o produto fala mais que o texto.
 * Fora da página por enquanto, mas com o código guardado: Modules, Pbqs, Languages, Demo,
 * Compare e Testimonials (depoimentos ilustrativos voltam quando houver reais).
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Quality />
        <Catalog />
        <Showcase />
        <ExamMap />
        <Packages />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  )
}
