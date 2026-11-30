"use client"

import { useEffect } from "react"
import type { Locale, PageKey } from "@/lib/site-routes"
import { siteCopy } from "@/lib/site-content"
import { HomePage } from "@/components/site/home-page"
import { ContentPage } from "@/components/site/content-page"
import { SiteHeader } from "@/components/site/site-header"
import { SiteFooter } from "@/components/site/site-footer"

export function Site({ locale, page }: { locale: Locale; page: PageKey }) {
  const copy = siteCopy[locale]

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <div className="site-shell" lang={locale}>
      <a className="skip-link" href="#main-content">{locale === "sv" ? "Hoppa till innehåll" : "Skip to content"}</a>
      <SiteHeader locale={locale} page={page} copy={copy} />
      {page === "home" ? (
        <HomePage locale={locale} copy={copy} />
      ) : (
        <ContentPage locale={locale} page={page} copy={copy} />
      )}
      <SiteFooter locale={locale} copy={copy} />
    </div>
  )
}
