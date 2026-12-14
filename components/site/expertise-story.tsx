import Image from "next/image"
import Link from "next/link"
import { routeHref, type Locale, type PageKey } from "@/lib/site-routes"
import { ArrowIcon } from "@/components/site/arrow-up-right"

export type ExpertiseItem = {
  title: string
  body: string
}

type ExpertiseStoryProps = {
  locale: Locale
  title: string
  items: ExpertiseItem[]
}

type CardMeta = {
  eyebrow: string
  detail: string
  points: string[]
  action: string
  route: PageKey
}

const cardExtras: Record<Locale, CardMeta[]> = {
  sv: [
    {
      eyebrow: "Självkännedom",
      detail: "I våra samtal utforskar vi hur erfarenheter och föreställningar och invanda beteenden påverkar ditt sätt att tänka och känna och agera.",
      points: ["Självbild och begränsande föreställningar", "Återkommande beteendemönster"],
      action: "Utforska coachning",
      route: "work",
    },
    {
      eyebrow: "Kommunikation",
      detail: "På Starman Academy kombinerar vi kunskap med reflektion och övningar och konkreta verktyg för verkliga samtal i vardagen.",
      points: ["Gränssättning och ansvar och relationer", "Kommunikation och svåra samtal"],
      action: "Upptäck Academy",
      route: "academy",
    },
    {
      eyebrow: "Självledarskap",
      detail: "Med NLP och psykosyntes och upplevelsebaserade övningar skapar vi större handlingsfrihet utan att gamla mönster tar över.",
      points: ["Beslut och förändring och självledarskap", "Kurser och program och retreat"],
      action: "Boka ett samtal",
      route: "contact",
    },
  ],
  en: [
    {
      eyebrow: "Self awareness",
      detail: "In our conversations we explore how experiences and beliefs and familiar behaviours influence the way you think and feel and act.",
      points: ["Self image and limiting beliefs", "Recurring behavioural patterns"],
      action: "Explore coaching",
      route: "work",
    },
    {
      eyebrow: "Communication",
      detail: "At Starman Academy we combine knowledge with reflection and practical exercises and tools for real everyday conversations.",
      points: ["Boundaries and responsibility and relationships", "Communication and difficult conversations"],
      action: "Discover the Academy",
      route: "academy",
    },
    {
      eyebrow: "Self leadership",
      detail: "With NLP and psychosynthesis and experiential exercises we create greater freedom to act without old patterns taking over.",
      points: ["Decisions and change and self leadership", "Courses and programmes and retreats"],
      action: "Start a conversation",
      route: "contact",
    },
  ],
}

export function ExpertiseStory({ locale, title, items }: ExpertiseStoryProps) {
  const imageAlt = locale === "sv"
    ? "Kristin Starman sitter i en ljus soffa med en laptop"
    : "Kristin Starman seated on a light sofa with a laptop"
  const leadCopy = locale === "sv"
    ? "Insikt är början. Förändring märks i det du gör. Du behöver inte bli någon annan utan kan utveckla din förmåga att förstå dig själv och välja hur du vill agera."
    : "Insight is the beginning. Change shows in what you do. You do not need to become someone else. You can develop your ability to understand yourself and choose how you want to act."
  const ctaLabel = locale === "sv" ? "Boka ett samtal" : "Start a conversation"
  const extras = cardExtras[locale]

  return (
    <section className="expertise-scroll" aria-labelledby="expertise-title">
      <div className="expertise-backdrop">
        <div className="expertise-stage__image">
          <Image src="/images/kristin-story.png" alt={imageAlt} fill sizes="100vw" loading="eager" />
        </div>
        <div className="expertise-stage__shade" aria-hidden="true" />
      </div>
      <div className="expertise-content">
        <div className="expertise-stage__heading">
          <h2 id="expertise-title">{title}</h2>
          <p className="expertise-stage__lead">{leadCopy}</p>
          <Link className="button button--dark expertise-stage__cta" href={routeHref(locale, "contact")}>
            {ctaLabel}<ArrowIcon />
          </Link>
        </div>
        <div className="expertise-cards">
          {items.map((item, index) => {
            const meta = extras[index]
            return (
              <article
                className={`expertise-card expertise-card--${index % 2 === 0 ? "left" : "right"} expertise-card--tone-${index + 1}`}
                key={item.title}
              >
                {meta && <span className="expertise-card__eyebrow">{meta.eyebrow}</span>}
                <h3>{item.title}</h3>
                <p className="expertise-card__summary">{item.body}</p>
                {meta && (
                  <>
                    <p className="expertise-card__detail">{meta.detail}</p>
                    <ul className="expertise-card__list">
                      {meta.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <Link className="expertise-card__link" href={routeHref(locale, meta.route)}>
                      {meta.action}<ArrowIcon />
                    </Link>
                  </>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
