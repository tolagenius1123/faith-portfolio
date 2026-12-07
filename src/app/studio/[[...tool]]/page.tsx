import type { Metadata } from "next"
import { metadata as studioMetadata } from "next-sanity/studio"
import { NextStudio } from "next-sanity/studio"

import config from "../../../../sanity.config"

export { viewport } from "next-sanity/studio"

export const metadata: Metadata = { ...studioMetadata, title: "Edit Faith's portfolio" }

export default function StudioPage() {
  return <NextStudio config={config} />
}
