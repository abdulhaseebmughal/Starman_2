import Image from "next/image"
import Link from "next/link"
import type { Locale } from "@/lib/site-routes"
import type { SiteCopy } from "@/lib/site-content"
import { routeHref } from "@/lib/site-routes"
import { Reveal } from "@/components/site/reveal"
import { ExpertiseStory } from "@/components/site/expertise-story"
import { ArrowIcon } from "@/components/site/arrow-up-right"

export function HomePage({ locale, copy }: { locale: Locale; copy: SiteCopy }) {
  const home = copy.home

  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="home-hero__copy hero-enter">
          <h1>{home.title} <em>{home.emphasis}</em></h1>
          <p className="home-hero__intro">{home.intro}</p>
          <p className="home-hero__body">{home.body}</p>
          <div className="button-row">
            <a className="button button--dark" href="#offers">{copy.buttons.explore}<ArrowIcon /></a>
            <Link className="text-link" href={routeHref(locale, "about")}>{copy.buttons.learn}<ArrowIcon /></Link>
          </div>
        </div>
        <div className="home-hero__image">
          <Image src="/images/hero-kristin.webp" alt={home.heroAlt} fill priority sizes="(max-width: 760px) 100vw, 50vw" />
          <div className="home-hero__caption">
            <strong>Kristin Starman</strong>
            <span>{copy.tagline}</span>
          </div>
        </div>
      </section>

      <section className="recognition-section">
        <div className="recognition-section__inner page-width">
          <Reveal className="recognition-section__heading">
            <h2>{home.recognitionTitle}</h2>
          </Reveal>
          <div className="recognition-section__body">
            {home.recognitionLines.map((line, index) => (
              <Reveal key={line} delay={index * 70}>
                <p>{line}</p>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <p className="recognition-section__end">{home.recognitionEnd}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <ExpertiseStory locale={locale} title={home.expertiseTitle} items={home.expertise} />

      <section className="offers-section" id="offers">
        <div className="page-width section-space">
          <Reveal className="section-heading section-heading--row">
            <div>
              <h2>{home.offersTitle}</h2>
            </div>
            <Link className="text-link" href={routeHref(locale, "academy")}>{copy.footer.academy}<ArrowIcon /></Link>
          </Reveal>
          <div className="offer-grid">
            {home.offerings.map((offer, index) => (
              <Reveal className="offer-card" key={offer.title} delay={index * 70}>
                <Link href={routeHref(locale, offer.route)} className="offer-card__link">
                  <div className="offer-card__image">
                    <Image src={offer.image} alt={offer.imageAlt} fill sizes="(max-width: 760px) 88vw, (max-width: 1080px) 44vw, 25vw" />
                  </div>
                  <div className="offer-card__content">
                    <h3>{offer.title}</h3>
                    <p>{offer.body}</p>
                    <span className="offer-card__action">{offer.action}<ArrowIcon /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-feature page-width section-space">
        <Reveal className="about-feature__image">
          <Image src="/images/kristin-portrait.webp" alt={locale === "sv" ? "Kristin Starman sitter i ett ljust rum" : "Kristin Starman seated in a light room"} fill sizes="(max-width: 760px) 100vw, 48vw" />
        </Reveal>
        <Reveal className="about-feature__copy" delay={120}>
          <h2>{home.aboutTitle}</h2>
          {home.aboutBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <Link className="text-link" href={routeHref(locale, "about")}>{home.aboutAction}<ArrowIcon /></Link>
        </Reveal>
      </section>

      <section className="retreat-feature">
        <div className="retreat-feature__image">
          <Image src="/images/retreat-hanhals.webp" alt={locale === "sv" ? "Deltagare samtalar under en retreat i Hanhals" : "Participants in conversation during a retreat in Hanhals"} fill sizes="(max-width: 760px) 100vw, 54vw" />
        </div>
        <Reveal className="retreat-feature__copy">
          <h2>{home.retreatTitle}</h2>
          <p>{home.retreatBody}</p>
          <p className="retreat-feature__date">{home.retreatDate}</p>
          <Link className="button button--cream" href={routeHref(locale, "retreat")}>{home.retreatAction}<ArrowIcon /></Link>
        </Reveal>
      </section>

      <section className="closing-section">
        <div className="closing-section__image" aria-hidden="true">
          <Image src="/images/kristin-closing.png" alt="" fill sizes="100vw" />
        </div>
        <Reveal className="closing-section__copy">
          <h2>{home.closingTitle}</h2>
          <p>{home.closingBody}</p>
          <Link className="button button--dark" href={routeHref(locale, "contact")}>{locale === "en" ? "Start a conversation" : copy.buttons.book}<ArrowIcon /></Link>
        </Reveal>
      </section>
    </main>
  )
}
