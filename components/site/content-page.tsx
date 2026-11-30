"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, type FormEvent } from "react"
import { routeHref, type Locale, type PageKey } from "@/lib/site-routes"
import type { Offering, SiteCopy } from "@/lib/site-content"
import { Reveal } from "@/components/site/reveal"
import { ArrowIcon } from "@/components/site/arrow-up-right"

type ContentPageProps = {
  locale: Locale
  page: Exclude<PageKey, "home">
  copy: SiteCopy
}

// These pages show their photo full width with the copy laid over the empty left side of the image.
const fullImageHeroPages = new Set<PageKey>(["work", "academy", "lectures", "about", "insights"])

function OfferingLinks({ offerings, locale }: { offerings: Offering[]; locale: Locale }) {
  return (
    <div className="related-grid">
      {offerings.map((offer, index) => (
        <Reveal className="related-card" key={offer.title} delay={index * 70}>
          <Link href={routeHref(locale, offer.route)}>
            <span className="related-card__image">
              <Image src={offer.image} alt={offer.imageAlt} fill sizes="(max-width: 760px) 86vw, 31vw" />
            </span>
            <span className="related-card__content">
              <strong>{offer.title}</strong>
              <span>{offer.body}</span>
              <span className="related-card__action">{offer.action}<ArrowIcon /></span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

function ContactForm({ locale, copy }: { locale: Locale; copy: SiteCopy }) {
  const [status, setStatus] = useState("")
  const formCopy = copy.form
  const subjectOptions = formCopy.subjectOptions

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const subject = String(formData.get("subject") ?? "")
    const message = String(formData.get("message") ?? "").trim()
    const topic = subject || (locale === "sv" ? "Kontakt från webbplatsen" : "Website enquiry")
    const body = [
      `${locale === "sv" ? "Namn" : "Name"}: ${name}`,
      `${locale === "sv" ? "Mejl" : "Email"}: ${email}`,
      `${locale === "sv" ? "Ämne" : "Subject"}: ${topic}`,
      "",
      message,
    ].join("\n")
    const mailto = `mailto:kristin@starman.nu?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(body)}`
    setStatus(locale === "sv" ? "Ditt mejlprogram öppnas nu." : "Your email app is opening now.")
    window.location.href = mailto
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        <span>{formCopy.name}</span>
        <input autoComplete="name" name="name" required />
      </label>
      <label>
        <span>{formCopy.email}</span>
        <input autoComplete="email" name="email" type="email" required />
      </label>
      <label>
        <span>{formCopy.subject}</span>
        <select defaultValue="" name="subject" required>
          {subjectOptions.map((option, index) => (
            <option key={option} value={index === 0 ? "" : option} disabled={index === 0}>
              {option}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{formCopy.message}</span>
        <textarea name="message" rows={5} required />
      </label>
      <button className="button button--dark" type="submit">{formCopy.submit}<ArrowIcon /></button>
      <p className="form-note">{formCopy.note}</p>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  )
}

export function ContentPage({ locale, page, copy }: ContentPageProps) {
  const pageCopy = copy.pages[page]
  const isContact = page === "contact"
  const isRetreat = page === "retreat"
  const isAcademy = page === "academy"
  const heroButtons = (
    <div className="button-row">
      {!isContact && <Link className="button button--dark" href={routeHref(locale, "contact")}>{copy.buttons.book}<ArrowIcon /></Link>}
      {isAcademy && <Link className="text-link" href={routeHref(locale, "starYourLife")}>{locale === "sv" ? "Se signaturprogrammet" : "Explore the signature programme"}<ArrowIcon /></Link>}
      {isRetreat && <a className="text-link" href="mailto:kristin@starman.nu?subject=Ny%C3%A5rsretreat%20Hanhals">{locale === "sv" ? "Anmäl intresse" : "Register your interest"}<ArrowIcon /></a>}
    </div>
  )

  return (
    <main id="main-content" className={`detail-page detail-page--${page}`}>
      {fullImageHeroPages.has(page) && pageCopy.image ? (
        <section className="image-hero">
          <div className="image-hero__media">
            <Image src={pageCopy.image} alt={pageCopy.imageAlt ?? ""} fill priority sizes="100vw" />
          </div>
          <div className="image-hero__copy page-width">
            <div className="image-hero__inner hero-enter">
              <h1>{pageCopy.title}</h1>
              <p className="image-hero__lead">{pageCopy.lead}</p>
              {heroButtons}
            </div>
          </div>
        </section>
      ) : (
      <section className={`detail-hero page-width${pageCopy.image ? "" : " detail-hero--plain"}`}>
        <div className="detail-hero__copy hero-enter">
          <h1>{pageCopy.title}</h1>
          <p className="detail-hero__lead">{pageCopy.lead}</p>
          {heroButtons}
        </div>
        {pageCopy.image && (
          <div className={`detail-hero__image${isRetreat ? " detail-hero__image--retreat" : ""}`}>
            <Image src={pageCopy.image} alt={pageCopy.imageAlt ?? ""} fill priority sizes="(max-width: 760px) 100vw, 50vw" />
            {isRetreat && <span className="image-note">{locale === "sv" ? "Hanhals · 6 januari 2027" : "Hanhals · 6 January 2027"}</span>}
          </div>
        )}
      </section>
      )}

      <div className="detail-content page-width">
        {pageCopy.sections.map((section, index) => (
          <Reveal key={section.heading} className={`detail-section${section.tone ? ` detail-section--${section.tone}` : ""}`} delay={index * 60}>
            <div className="detail-section__content">
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
              {section.items && (
                <ul className="detail-list">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </div>
          </Reveal>
        ))}
      </div>

      {pageCopy.closing && (
        <section className="detail-closing page-width">
          <Reveal>
            <p>{pageCopy.closing}</p>
            {!isContact && <Link className="button button--dark" href={routeHref(locale, "contact")}>{copy.buttons.book}<ArrowIcon /></Link>}
          </Reveal>
        </section>
      )}

      {isContact && (
        <section className="contact-panel page-width" aria-labelledby="contact-form-title">
          <div className="contact-panel__intro">
            <h2 id="contact-form-title">{locale === "sv" ? "Börja med det du vet." : "Start with what you know."}</h2>
            <p>{locale === "sv" ? "Ett par rader räcker. Du kan också skriva direkt till" : "A few lines are enough. You can also email"} <a href="mailto:kristin@starman.nu">kristin@starman.nu</a>.</p>
          </div>
          <ContactForm locale={locale} copy={copy} />
        </section>
      )}

      {pageCopy.related && <section className="detail-related page-width"><div className="section-heading"><h2>{locale === "sv" ? "Hitta ditt nästa steg" : "Find your next step"}</h2></div><OfferingLinks offerings={pageCopy.related} locale={locale} /></section>}
    </main>
  )
}
