"use client";

import { useEffect, useRef } from "react";

import { useSite } from "@/lib/site-context";

/*
 * Fundo de código em movimento (pedido do usuário, 15/11/2026): colunas de caracteres caindo devagar,
 * em vermelho translúcido (cabeça a 32%, rastro mais fraco), atrás de todo o conteúdo. Decoração pura: aria-hidden, sem clique.
 * Cai sem parar. Para com o botão "Pausar animações" (WCAG 2.2.2); com "reduzir movimento" a página
 * começa pausada e o visitante pode ligar pelo botão "Retomar animações".
 */
const GLYPHS = "0123456789ABCDEF{}[]<>/$#=;:".split("");
const FONT = 14; // px
const COL = 22; // distância entre colunas
const TRAIL = 22; // caracteres no rastro de cada coluna
const HEAD_ALPHA = 0.32; // cabeça a 32%; com 15% o usuário não percebia o efeito
const RGB = "244, 79, 98"; // vermelho da barra da Black Friday (--promo), pedido do usuário
const FPS = 24;

export function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { paused } = useSite();
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    // O canvas não lê variáveis CSS: pega o nome real da fonte mono carregada pelo next/font.
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono").trim() || "monospace";
    let w = 0;
    let h = 0;
    let heads: number[] = [];
    let speeds: number[] = [];
    let seeds: number[] = [];
    let raf = 0;
    let last = 0;

    const glyph = (col: number, row: number, seed: number) => GLYPHS[Math.abs((col * 131 + row * 17 + seed) % GLYPHS.length)];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = document.documentElement.clientWidth; // sem a barra de rolagem, para não esticar
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(w / COL);
      const rows = h / FONT;
      // Cerca de metade das colunas fica em espera (começa bem acima da tela), para a chuva ser esparsa.
      heads = Array.from({ length: cols }, () => Math.random() * rows * 1.4 - rows * 0.4);
      speeds = Array.from({ length: cols }, () => 0.06 + Math.random() * 0.14);
      seeds = Array.from({ length: cols }, () => Math.floor(Math.random() * 1000));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${FONT}px ${mono}, ui-monospace, monospace`;
      ctx.textBaseline = "top";
      const rows = h / FONT;
      for (let c = 0; c < heads.length; c++) {
        const head = Math.floor(heads[c]);
        for (let k = 0; k < TRAIL; k++) {
          const row = head - k;
          if (row < 0 || row > rows) continue;
          const a = HEAD_ALPHA * (k === 0 ? 1 : 0.8 * (1 - k / TRAIL) ** 0.7);
          ctx.fillStyle = `rgba(${RGB}, ${a.toFixed(3)})`;
          ctx.fillText(glyph(c, row, seeds[c]), c * COL + 4, row * FONT);
        }
      }
    };

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (pausedRef.current || now - last < 1000 / FPS) return;
      last = now;
      const rows = h / FONT;
      for (let c = 0; c < heads.length; c++) {
        heads[c] += speeds[c];
        if (heads[c] - TRAIL > rows) {
          heads[c] = -Math.random() * rows * 0.4; // volta ao topo depois de uma pausa curta
          seeds[c] = Math.floor(Math.random() * 1000);
        }
        // troca um caractere de vez em quando, como código sendo reescrito
        if (Math.random() < 0.02) seeds[c] += 1;
      }
      draw();
    };

    resize();
    draw();
    // Sempre roda; quem para é o botão "Pausar animações". Com "reduzir movimento" no sistema a página já
    // começa pausada (site-context), e o botão "Retomar animações" liga a chuva.
    raf = requestAnimationFrame(step);
    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
