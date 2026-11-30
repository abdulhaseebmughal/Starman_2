export type Locale = "sv" | "en"

export type PageKey =
  | "home"
  | "work"
  | "academy"
  | "courses"
  | "starYourLife"
  | "retreat"
  | "lectures"
  | "about"
  | "insights"
  | "contact"

const paths: Record<Locale, Record<PageKey, string>> = {
  sv: {
    home: "",
    work: "arbeta-med-mig",
    academy: "academy",
    courses: "academy/kurser",
    starYourLife: "academy/star-your-life",
    retreat: "academy/retreat",
    lectures: "forelasningar",
    about: "om-kristin",
    insights: "insikter",
    contact: "kontakt",
  },
  en: {
    home: "en",
    work: "en/work-with-me",
    academy: "en/academy",
    courses: "en/academy/courses",
    starYourLife: "en/academy/star-your-life",
    retreat: "en/academy/retreat",
    lectures: "en/lectures",
    about: "en/about-kristin",
    insights: "en/insights",
    contact: "en/contact",
  },
}

export function routeHref(locale: Locale, page: PageKey) {
  const path = paths[locale][page]
  return path ? `/${path}` : "/"
}

export function resolveRoute(slug: string[]): { locale: Locale; page: PageKey } | null {
  const segments = slug.filter(Boolean)
  const locale: Locale = segments[0] === "en" ? "en" : "sv"
  const pagePath = (locale === "en" ? segments.slice(1) : segments).join("/")
  const match = (Object.entries(paths[locale]) as [PageKey, string][]).find(
    ([, path]) => path === (locale === "en" ? (pagePath ? `en/${pagePath}` : "en") : pagePath),
  )

  return match ? { locale, page: match[0] } : null
}
