"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

export function SmoothScroll() {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)
  const firstPath = useRef(true)
  const fromHistory = useRef(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // Anchor offsets come from scroll-padding-top in globals.css.
    const lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.95, anchors: true })
    lenisRef.current = lenis
    const onPopState = () => { fromHistory.current = true }
    window.addEventListener("popstate", onPopState)

    return () => {
      window.removeEventListener("popstate", onPopState)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // A smooth scroll still easing on the old page must not carry over to the new one.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    const lenis = lenisRef.current
    if (!lenis) return
    if (fromHistory.current) {
      fromHistory.current = false
      lenis.scrollTo(window.scrollY, { immediate: true, force: true })
      return
    }
    lenis.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  return null
}
