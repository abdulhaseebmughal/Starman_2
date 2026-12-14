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
        <div className="home-hero__portrait">
          <Image
            src="/images/hero-kristin-cutout.png"
            alt={locale === "sv" ? "Kristin Starman porträtt" : "Kristin Starman portrait"}
            width={592}
            height={1047}
            priority
            sizes="(max-width: 820px) 82vw, 44vw"
          />
        </div>
        <div className="home-hero__copy hero-enter">
          <h1>{home.title} <em>{home.emphasis}</em></h1>
          <p className="home-hero__intro">{home.intro}</p>
          <p className="home-hero__body">{home.body}</p>
          <div className="button-row">
            <a className="button button--dark" href="#offers">{copy.buttons.explore}<ArrowIcon /></a>
            <Link className="text-link" href={routeHref(locale, "about")}>{copy.buttons.learn}<ArrowIcon /></Link>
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

      <section className="about-feature">
        <div className="about-feature__inner page-width">
          <div className="about-feature__copy">
            <span className="about-feature__signature">Kristin Starman</span>
            <h2>
              {(() => {
                const pivot = locale === "sv" ? " än av " : " than in "
                const splitIndex = home.aboutTitle.indexOf(pivot)
                if (splitIndex === -1) return home.aboutTitle
                return (
                  <>
                    {home.aboutTitle.slice(0, splitIndex)}{" "}
                    <strong>{home.aboutTitle.slice(splitIndex + 1)}</strong>
                  </>
                )
              })()}
            </h2>
            {home.aboutBody.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link className="about-feature__cta" href={routeHref(locale, "about")}>{home.aboutAction}</Link>
          </div>
          <div className="about-feature__portrait">
            <Image
              src="/images/kristin-about-cutout.png"
              alt={locale === "sv" ? "Kristin Starman porträtt" : "Kristin Starman portrait"}
              width={529}
              height={918}
              sizes="(max-width: 960px) 78vw, 42vw"
            />
          </div>
        </div>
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
