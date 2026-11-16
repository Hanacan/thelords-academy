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
        <a href="#top" aria-label="The Lords Academy" className="group mt-14 flex items-baseline gap-[0.15em] leading-[0.8] select-none">
          {/* Mesma posição e tamanho de antes; só "The Lords" em vermelho e "Academy" em itálico (pedido do usuário) */}
          <span className="font-display text-[clamp(3rem,11vw,10rem)] font-bold text-promo">The Lords</span>
          <span className="font-serif-italic text-[clamp(3rem,11vw,10rem)] text-faint transition-colors duration-200 group-hover:text-foreground">Academy</span>
        </a>
      </div>
    </footer>
  );
}
