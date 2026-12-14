import { Analytics } from "@vercel/analytics/next"
import { Cormorant_Garamond, DM_Sans, Pinyon_Script } from "next/font/google"
import type { Metadata, Viewport } from "next"
import "./globals.css"

const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
})

const signatureFont = Pinyon_Script({
  variable: "--font-signature",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
})

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Starman Communication | Kommunikation som når ut. Och in.",
    template: "%s | Starman Communication",
  },
  description: "Kristin Starman arbetar med kommunikation, beteenden och förändring. Coaching, utbildning och upplevelser för större handlingsfrihet.",
  applicationName: "Starman Communication",
  generator: "Next.js",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Starman Communication",
    title: "Starman Communication | Kommunikation som når ut. Och in.",
    description: "Coaching, utbildning och upplevelser med Kristin Starman.",
    locale: "sv_SE",
  },
  // The site has its own English version behind the ENG switch, so browsers must not machine translate the Swedish pages.
  other: { google: "notranslate" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#123436",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv" translate="no">
      <body className={`${editorial.variable} ${bodyFont.variable} ${signatureFont.variable}`}>
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
