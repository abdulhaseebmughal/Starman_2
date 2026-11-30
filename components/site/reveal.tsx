"use client"

import { useEffect, useRef, type ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!element || reduceMotion || !("IntersectionObserver" in window)) return

    document.documentElement.classList.add("motion-ready")
    element.style.setProperty("--reveal-delay", `${delay}ms`)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible")
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [delay])

  return <div ref={elementRef} className={`reveal ${className}`.trim()}>{children}</div>
}
