import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Site } from "@/components/site/site"
import { siteCopy } from "@/lib/site-content"
import { resolveRoute, routeHref } from "@/lib/site-routes"

type RouteProps = {
  params: Promise<{ slug: string[] }>
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params
  const route = resolveRoute(slug)

  if (!route) return { title: "Page not found | Starman Communication" }
  const title = route.page === "home"
    ? route.locale === "en" ? siteCopy.en.tagline : "Starman Communication"
    : siteCopy[route.locale].pages[route.page].title

  return {
    title,
    description: route.page === "home" ? siteCopy[route.locale].tagline : siteCopy[route.locale].pages[route.page].lead,
    alternates: {
      canonical: routeHref(route.locale, route.page),
      languages: {
        "sv-SE": routeHref("sv", route.page),
        en: routeHref("en", route.page),
      },
    },
  }
}

export default async function LocalizedPage({ params }: RouteProps) {
  const { slug } = await params
  const route = resolveRoute(slug)
  if (!route) notFound()

  return <Site locale={route.locale} page={route.page} />
}
