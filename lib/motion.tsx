"use client"

import * as React from "react"

/**
 * Pausa global do movimento contínuo (faixas, ciclo do código, cursores, carrossel).
 * WCAG 2.2.2: o que se move sozinho por mais de 5 s precisa de um controle para pausar.
 * O estado fica em <html data-motion="paused"> e no localStorage.
 */
const KEY = "lords-motion-paused"
const EVT = "lords:motion"

function read(): boolean {
  if (typeof document === "undefined") return false
  return document.documentElement.getAttribute("data-motion") === "paused"
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb)
  return () => window.removeEventListener(EVT, cb)
}

export function setMotionPaused(paused: boolean) {
  const el = document.documentElement
  if (paused) el.setAttribute("data-motion", "paused")
  else el.removeAttribute("data-motion")
  try {
    localStorage.setItem(KEY, paused ? "1" : "0")
  } catch {}
  window.dispatchEvent(new Event(EVT))
}

export function useMotionPaused(): boolean {
  return React.useSyncExternalStore(subscribe, read, () => false)
}

/** Restaura a escolha salva ao carregar a página. */
export function MotionRestore() {
  React.useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "1") setMotionPaused(true)
    } catch {}
  }, [])
  return null
}

const RM_QUERY = "(prefers-reduced-motion: reduce)"
function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY)
  mq.addEventListener("change", cb)
  return () => mq.removeEventListener("change", cb)
}
export function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(subscribeReduced, () => window.matchMedia(RM_QUERY).matches, () => false)
}

/**
 * Entrada suave das seções: cada bloco [data-reveal] surge uma vez ao entrar na tela.
 * Só arma com JS e sem "reduzir movimento"; sem isso tudo já aparece.
 */
export function RevealObserver() {
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const root = document.documentElement
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            ;(e.target as HTMLElement).dataset.shown = ""
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" }
    )
    els.forEach((el) => io.observe(el))
    root.dataset.revealReady = ""
    return () => io.disconnect()
  }, [])
  return null
}
