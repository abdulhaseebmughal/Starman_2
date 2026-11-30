"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { routeHref, type Locale, type PageKey } from "@/lib/site-routes"
import type { SiteCopy } from "@/lib/site-content"
import { ArrowIcon } from "@/components/site/arrow-up-right"

type SiteHeaderProps = {
  locale: Locale
  page: PageKey
  copy: SiteCopy
}

const navOrder: Exclude<PageKey, "courses" | "starYourLife" | "retreat" | "contact">[] = [
  "home",
  "work",
  "academy",
  "lectures",
  "about",
  "insights",
]

export function SiteHeader({ locale, page, copy }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navLabel = (key: (typeof navOrder)[number]) => copy.nav[key]
  const navHref = (key: (typeof navOrder)[number]) => routeHref(locale, key)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="wordmark" href={routeHref(locale, "home")} aria-label={`${copy.footer.heading}, ${copy.nav.home}`} onClick={() => setMenuOpen(false)}>
          <Image className="wordmark__symbol" src="/images/client-starman-logo.png" alt="" width={469} height={128} priority />
          <span className="wordmark__copy">
            <span className="wordmark__name">Starman</span>
            <span className="wordmark__descriptor">Communication</span>
          </span>
        </Link>

        <nav id="primary-navigation" className={`primary-nav${menuOpen ? " primary-nav--open" : ""}`} aria-label={locale === "sv" ? "Huvudmeny" : "Main navigation"}>
          {navOrder.map((key) => (
            <Link
              key={key}
              href={navHref(key)}
              aria-current={page === key || (key === "academy" && ["courses", "starYourLife", "retreat"].includes(page)) ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {navLabel(key)}
            </Link>
          ))}
          <Link className="button button--small button--dark nav-booking" href={routeHref(locale, "contact")} onClick={() => setMenuOpen(false)}>
            {copy.buttons.book}<ArrowIcon />
          </Link>
        </nav>

        <div className="site-header__actions">
          <div className="lang-switch" role="group" aria-label={locale === "sv" ? "Välj språk" : "Choose language"}>
            <Link href={routeHref("en", page)} aria-current={locale === "en" ? "true" : undefined} lang="en" hrefLang="en">
              ENG
            </Link>
            <Link href={routeHref("sv", page)} aria-current={locale === "sv" ? "true" : undefined} lang="sv" hrefLang="sv">
              SWEDEN
            </Link>
          </div>
          <Link className="button button--small button--dark header-cta" href={routeHref(locale, "contact")}>
            {copy.buttons.book}
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? (locale === "sv" ? "Stäng meny" : "Close menu") : copy.menuLabel}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
