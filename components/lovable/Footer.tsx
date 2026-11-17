"use client";

import { useSite } from "@/lib/site-context";

import { Wordmark } from "./Header";

export function Footer() {
  const { t } = useSite();
  const links = [
    { href: "#certificacoes", label: t.nav.certs },
    { href: "#como-funciona", label: t.nav.how },
    { href: "#pacotes", label: t.nav.packages },
    { href: "#faq", label: t.nav.faq },
  ];
  // Rodapé no padrão de mercado (pedido do usuário, 17/11/2026, referência offsec.com): marca pequena com a linha
  // do que fazemos, links à direita e o aviso legal com o copyright embaixo. Os links serão revistos depois.
  return (
    <footer className="border-t border-border pt-14 pb-10">
      <div className="container-fluid">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-4 text-[0.9rem] leading-relaxed text-muted-foreground">{t.hero.eyebrow}</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label={t.footer.navLabel}>
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[0.92rem] text-muted-foreground transition-colors hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-10 border-t border-border pt-6 text-[0.8rem] leading-relaxed text-pretty text-faint">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
