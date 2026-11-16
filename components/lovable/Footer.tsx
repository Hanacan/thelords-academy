"use client";

import { useSite } from "@/lib/site-context";

export function Footer() {
  const { t } = useSite();
  const links = [
    { href: "#certificacoes", label: t.nav.certs },
    { href: "#como-funciona", label: t.nav.how },
    { href: "#pacotes", label: t.nav.packages },
    { href: "#faq", label: t.nav.faq },
  ];
  return (
    <footer className="overflow-hidden border-t border-border pt-16">
      {/* @container: o tamanho da marca acompanha a largura do rodapé (cqi). O bloco interno tem a largura da marca
          (w-fit), então o menu do rodapé termina exatamente onde termina "Academy". */}
      <div className="container-fluid @container">
        <div className="w-fit max-w-full">
          <div className="flex w-0 min-w-full flex-col justify-between gap-10 lg:flex-row lg:items-start">
            <p className="max-w-xl text-[0.8rem] leading-relaxed text-faint">{t.footer.disclaimer}</p>
            <nav className="flex shrink-0 flex-wrap gap-x-6 gap-y-2" aria-label="Rodapé">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground">
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
          {/* Marca numa linha só, "Academy" ao lado na mesma linha de base. Na Noto Sans Display o "h" sobe 6,5% acima
              das maiúsculas (766 contra 719 por mil): "T" e "L" crescem nessa proporção para os topos se alinharem.
              O espaço embaixo guarda a perna do "y". */}
          <a
            href="#top"
            aria-label="The Lords Academy"
            className="group mt-14 flex items-baseline gap-[min(3rem,3.6cqi)] pb-[min(3.5rem,4cqi)] leading-[0.8] whitespace-nowrap select-none"
          >
            <span aria-hidden className="font-display text-[min(10rem,11.6cqi)] font-bold text-promo">
              <span className="text-[1.065em]">T</span>he <span className="text-[1.065em]">L</span>ords
            </span>
            <span aria-hidden className="font-serif-italic text-[min(10rem,11.6cqi)] text-faint transition-colors duration-200 group-hover:text-foreground">
              Academy
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
