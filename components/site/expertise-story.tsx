"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import type { Locale } from "@/lib/site-routes"

export type ExpertiseItem = {
  title: string
  body: string
}

type ExpertiseStoryProps = {
  locale: Locale
  title: string
  items: ExpertiseItem[]
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const easeOut = (value: number) => 1 - (1 - value) ** 3

export function ExpertiseStory({ locale, title, items }: ExpertiseStoryProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const imageAlt = locale === "sv"
    ? "Kristin Starman sitter i en ljus soffa med en laptop"
    : "Kristin Starman seated on a light sofa with a laptop"

  useEffect(() => {
    const section = sectionRef.current
    const image = imageRef.current
    if (!section || !image) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-story-card]"))
    section.classList.add("expertise-scroll--ready")

    let sectionTop = 0
    let range = 1
    let target = 0
    let current = 0
    let frame = 0

    // Layout is read only on resize, never inside the animation frame.
    const measure = () => {
      sectionTop = section.getBoundingClientRect().top + window.scrollY
      range = Math.max(1, section.offsetHeight - window.innerHeight)
    }

    const render = (progress: number) => {
      image.style.transform = `translate3d(0, ${(-progress * 14).toFixed(2)}px, 0) scale(${(1.02 + progress * 0.04).toFixed(4)})`
      cards.forEach((card, index) => {
        const entrance = easeOut(clamp01((progress - (0.06 + index * 0.24)) / 0.3))
        card.style.opacity = entrance.toFixed(3)
        card.style.transform = `translate3d(0, ${((1 - entrance) * 28).toFixed(2)}px, 0)`
      })
    }

    // Ease the drawn progress toward the scroll position so the cards glide instead of jumping.
    const tick = () => {
      current += (target - current) * 0.16
      if (Math.abs(target - current) < 0.0004) current = target
      render(current)
      frame = current === target ? 0 : window.requestAnimationFrame(tick)
    }

    const onScroll = () => {
      target = clamp01((window.scrollY - sectionTop) / range)
      if (!frame) frame = window.requestAnimationFrame(tick)
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    target = current = clamp01((window.scrollY - sectionTop) / range)
    render(current)
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section className="expertise-scroll" ref={sectionRef} aria-labelledby="expertise-title">
      <div className="expertise-stage">
        <div className="expertise-stage__image" ref={imageRef}>
          <Image src="/images/kristin-story.png" alt={imageAlt} fill sizes="100vw" loading="eager" />
        </div>
        <div className="expertise-stage__shade" aria-hidden="true" />
        <div className="expertise-stage__heading">
          <h2 id="expertise-title">{title}</h2>
        </div>
        <div className="expertise-cards">
          {items.map((item, index) => (
            <article
              className={`expertise-card expertise-card--${index % 2 === 0 ? "left" : "right"} expertise-card--tone-${index + 1}`}
              data-story-card
              key={item.title}
            >
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
