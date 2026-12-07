import type { Metadata } from "next"
import { Fraunces, Instrument_Sans } from "next/font/google"

import { Cursor } from "@/components/cursor"
import { Grain } from "@/components/grain"
import { Preloader } from "@/components/preloader"
import { SiteProvider } from "@/components/providers/site-provider"
import { SiteHeader } from "@/components/site-header"
import { refreshSanityContent } from "@/sanity/actions"
import { SanityLive } from "@/sanity/live"
import { getSiteContent } from "@/sanity/queries"
import "./globals.css"

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
})

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
})

export async function generateMetadata(): Promise<Metadata> {
  const { metaDescription } = await getSiteContent()
  return {
    title: "Okpe Faith Oloh | Market Research and Brand Strategy",
    description: metaDescription,
  }
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { cv, location } = await getSiteContent()

  return (
    <html lang="en" className={`${fraunces.variable} ${instrumentSans.variable} antialiased`}>
      <body>
        <noscript>
          <style>{"[data-preloader]{display:none}"}</style>
        </noscript>
        <SiteProvider>
          <Preloader location={location} />
          <SiteHeader cv={cv} />
          {children}
          <Cursor />
          <Grain />
        </SiteProvider>
        <SanityLive action={refreshSanityContent} />
      </body>
    </html>
  )
}
