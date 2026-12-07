"use server"

import { updateTag } from "next/cache"
import { parseTags } from "next-sanity/live"

// next-sanity's default action uses revalidateTag(tag, "max") in production, which serves the
// stale page to the tab that triggered it. updateTag expires the cache so that refresh is fresh.
export async function refreshSanityContent(unsafeTags: unknown) {
  for (const tag of parseTags(unsafeTags).tags) updateTag(tag)
  return "refresh" as const
}
