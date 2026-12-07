import { revalidateTag } from "next/cache"
import { type NextRequest, NextResponse } from "next/server"
import { parseBody } from "next-sanity/webhook"

import { SANITY_CACHE_TAG } from "@/sanity/live"

// Backup for <SanityLive />: Live only refreshes the cache while someone has the site open,
// so this webhook makes sure the next visitor sees new content even if nobody was browsing.
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 })

  const { isValidSignature } = await parseBody(request, secret, true)
  if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 })

  revalidateTag(SANITY_CACHE_TAG, { expire: 0 })
  return NextResponse.json({ revalidated: true })
}
