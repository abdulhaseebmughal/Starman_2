import Image from "next/image"
import Link from "next/link"
import { routeHref, type Locale } from "@/lib/site-routes"
import type { SiteCopy } from "@/lib/site-content"
import { ArrowIcon } from "@/components/site/arrow-up-right"

export function SiteFooter({ locale, copy }: { locale: Locale; copy: SiteCopy }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__main page-width">
        <div className="site-footer__brand">
          <Link className="wordmark wordmark--light" href={routeHref(locale, "home")} aria-label={`${copy.footer.heading}, ${copy.nav.home}`}>
            <Image className="wordmark__symbol" src="/images/client-starman-logo.png" alt="" width={469} height={128} />
            <span className="wordmark__copy">
              <span className="wordmark__name">Starman</span>
              <span className="wordmark__descriptor">Communication</span>
            </span>
          </Link>
          <p>{copy.footer.line}</p>
        </div>
        <div className="site-footer__links">
          <p className="eyebrow">{locale === "sv" ? "Utforska" : "Explore"}</p>
          <Link href={routeHref(locale, "work")}>{copy.nav.work}</Link>
          <Link href={routeHref(locale, "academy")}>{copy.nav.academy}</Link>
          <Link href={routeHref(locale, "lectures")}>{copy.nav.lectures}</Link>
          <Link href={routeHref(locale, "about")}>{copy.nav.about}</Link>
          <Link href={routeHref(locale, "insights")}>{copy.nav.insights}</Link>
        </div>
        <div className="site-footer__contact">
          <p className="eyebrow">{locale === "sv" ? "Börja här" : "Start here"}</p>
          <a href="mailto:kristin@starman.nu">kristin@starman.nu</a>
          <Link className="footer-cta" href={routeHref(locale, "contact")}>
            {copy.buttons.book}<ArrowIcon />
          </Link>
        </div>
      </div>
      <div className="site-footer__bottom page-width">
        <span>© {new Date().getFullYear()} {copy.footer.heading}</span>
        <span>{copy.tagline}</span>
      </div>
    </footer>
  )
}
