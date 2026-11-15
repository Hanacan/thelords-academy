import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Catalog } from "@/components/site/catalog"
import { Modules } from "@/components/site/modules"
import { Pbqs } from "@/components/site/pbqs"
import { Languages } from "@/components/site/languages"
import { Demo } from "@/components/site/demo"
import { Packages } from "@/components/site/packages"
import { Compare, CtaBanner, Faq, SiteFooter, Testimonials } from "@/components/site/rest"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Catalog />
        <Modules />
        <Pbqs />
        <Languages />
        <Demo />
        <Packages />
        <Compare />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  )
}
