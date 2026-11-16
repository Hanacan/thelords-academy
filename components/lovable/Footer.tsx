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
      <div className="container-fluid">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <p className="max-w-xl text-[0.8rem] leading-relaxed text-faint">{t.footer.disclaimer}</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Rodapé">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        {/* Marca grande numa linha só: o tamanho acompanha a largura do rodapé (cqi), então "The Lords" nunca quebra
            e "Academy" fica sempre ao lado, na mesma linha de base. "The Lords" em maiúsculas (por CSS) para o "h" não passar da altura do "T";
            o espaço embaixo guarda a perna do "y", que a linha apertada cortava. */}
        <div className="@container mt-14 pb-[min(3.5rem,4cqi)]">
          <a href="#top" aria-label="The Lords Academy" className="group flex items-baseline gap-[min(3rem,3.6cqi)] leading-[0.8] whitespace-nowrap select-none">
            <span className="font-display text-[min(10rem,11.6cqi)] font-bold uppercase text-promo">The Lords</span>
            <span className="font-serif-italic text-[min(10rem,11.6cqi)] text-faint transition-colors duration-200 group-hover:text-foreground">Academy</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
