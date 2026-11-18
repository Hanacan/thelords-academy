"use client";

import { useEffect } from "react";

/**
 * Rolagem suave e rápida para qualquer link "#secao" da página (pedido do usuário, 17/11/2026):
 * no lugar do pulo seco, a página desliza até a seção com a curva de movimento da marca
 * (--ease-in-out, cubic-bezier(0.77, 0, 0.175, 1)). Duração pela distância, entre 380 e 700 ms.
 * Rodinha, toque ou tecla durante a rolagem devolvem o controle na hora.
 * A distância do topo vem do scroll-padding-top do CSS, a mesma regra que o navegador usa.
 */

/** Curva cúbica de Bézier resolvida de verdade (bissecção no eixo do tempo), sem aproximação. */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 30; i++) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-6) break;
      if (v < x) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return sy(t);
  };
}

const EASE_IN_OUT = cubicBezier(0.77, 0, 0.175, 1);

export function SmoothAnchors() {
  useEffect(() => {
    let raf = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };

    const scrollToEl = (el: HTMLElement) => {
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const from = window.scrollY;
      const to = Math.min(max, Math.max(0, el.getBoundingClientRect().top + from - pad));
      const dist = Math.abs(to - from);
      const done = () => {
        // Leva o foco para a seção (leitor de tela e Tab continuam dali), sem rolar de novo.
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      };
      if (dist < 2) return done();
      const dur = Math.min(700, Math.max(380, 300 + dist * 0.12));
      const start = performance.now();
      window.addEventListener("wheel", stop, { passive: true });
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("keydown", stop);
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / dur);
        window.scrollTo({ top: from + (to - from) * EASE_IN_OUT(p), behavior: "instant" as ScrollBehavior });
        if (p < 1) raf = requestAnimationFrame(step);
        else {
          stop();
          done();
        }
      };
      raf = requestAnimationFrame(step);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href^='#']") as HTMLAnchorElement | null;
      const hash = a?.getAttribute("href") ?? "";
      if (hash.length < 2) return;
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      stop();
      if (location.hash !== hash) history.pushState(null, "", hash);
      // Espera um quadro: o menu do celular fecha no mesmo clique e muda a altura do cabeçalho.
      requestAnimationFrame(() => scrollToEl(el));
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      stop();
    };
  }, []);

  return null;
}
