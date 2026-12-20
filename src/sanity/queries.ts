import { defineQuery } from "next-sanity"

import type { Fact, Stat } from "@/lib/content"
import { SANITY_CACHE_TAG, sanityFetch } from "@/sanity/live"
import { defaultMetaTitle, type experienceGroups } from "@/sanity/constants"

const imageFields = `{ "src": asset->url, alt }`

const SITE_CONTENT_QUERY = defineQuery(`*[_id == "siteContent"][0] {
  openToWork,
  heroFocus,
  heroTagline,
  "openTo": coalesce(openTo, []),
  "headshot": headshot ${imageFields},
  "disciplines": coalesce(disciplines, []),
  aboutStatement,
  "aboutParagraphs": coalesce(aboutParagraphs, []),
  "aboutStats": coalesce(aboutStats[] { value, label, countUp }, []),
  highlightLabel,
  highlightTitle,
  highlightIntro,
  "highlightStats": coalesce(highlightStats[] { value, label, countUp }, []),
  highlightNote,
  "highlightImage": highlightImage ${imageFields},
  highlightImageCaption,
  "expertise": coalesce(expertise[] { title, "skills": coalesce(skills, []) }, []),
  education,
  "certifications": coalesce(certifications, []),
  email,
  phone,
  linkedin,
  "cv": cv.asset->url,
  location,
  contactIntro,
  metaTitle,
  metaDescription
}`)

const PROJECTS_QUERY = defineQuery(`*[_type == "project" && defined(slug.current)] | order(orderRank) {
  "slug": slug.current,
  title,
  client,
  sector,
  role,
  summary,
  description,
  "image": image.asset->url,
  "imageAlt": image.alt,
  surface,
  facts[] { value, label, countUp },
  sections[] { heading, body },
  "link": select(defined(link.href) => link { label, href })
}`)

const EXPERIENCE_QUERY = defineQuery(`*[_type == "experience"] | order(orderRank) {
  _id,
  company,
  role,
  group,
  period,
  location,
  summary,
  "logo": logo.asset->url
}`)

type RawFact = { value: string; label: string; countUp: boolean | null }

export type SanityImage = { src: string; alt: string }

type RawSiteContent = {
  openToWork: boolean | null
  heroFocus: string
  heroTagline: string
  openTo: string[]
  headshot: SanityImage
  disciplines: string[]
  aboutStatement: string
  aboutParagraphs: string[]
  aboutStats: RawFact[]
  highlightLabel: string
  highlightTitle: string
  highlightIntro: string
  highlightStats: RawFact[]
  highlightNote: string | null
  highlightImage: SanityImage
  highlightImageCaption: string | null
  expertise: { title: string; skills: string[] }[]
  education: string
  certifications: string[]
  email: string
  phone: string
  linkedin: string
  cv: string
  location: string
  contactIntro: string
  metaTitle: string | null
  metaDescription: string
}

export type SiteContent = Omit<RawSiteContent, "aboutStats" | "highlightStats" | "metaTitle"> & {
  metaTitle: string
  aboutStats: (Stat | Fact)[]
  highlightStats: (Stat | Fact)[]
}

type RawProject = {
  slug: string
  title: string
  client: string
  sector: string
  role: string
  summary: string
  description: string
  image: string
  imageAlt: string | null
  surface: "light" | "dark"
  facts: RawFact[] | null
  sections: { heading: string; body: string }[] | null
  link: { label: string; href: string } | null
}

export type Project = Omit<RawProject, "facts" | "sections"> & {
  facts: (Stat | Fact)[]
  sections: { heading: string; body: string }[]
}

export type ExperienceRole = {
  _id: string
  company: string
  role: string
  group: (typeof experienceGroups)[number]
  period: string
  location: string
  summary: string
  logo: string | null
}

const NUMERIC_VALUE = /^([^\d]*)(\d[\d,]*(?:\.(\d+))?)(.*)$/

function toStat({ value, label, countUp }: RawFact): Stat | Fact {
  const match = countUp === false ? null : value.match(NUMERIC_VALUE)
  if (!match) return { text: value, label }
  const [, prefix, number, decimals, suffix] = match
  return {
    value: Number(number.replaceAll(",", "")),
    decimals: decimals?.length,
    prefix: prefix || undefined,
    suffix: suffix || undefined,
    label,
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  "use cache"
  const { data } = await sanityFetch({ query: SITE_CONTENT_QUERY, tags: [SANITY_CACHE_TAG] })
  if (!data) throw new Error('Sanity has no "Site content" document. Run `npm run seed` or create it in /studio.')
  const content = data as RawSiteContent
  return {
    ...content,
    metaTitle: content.metaTitle?.trim() || defaultMetaTitle,
    aboutStats: content.aboutStats.map(toStat),
    highlightStats: content.highlightStats.map(toStat),
  }
}

export async function getProjects(): Promise<Project[]> {
  "use cache"
  const { data } = await sanityFetch({ query: PROJECTS_QUERY, tags: [SANITY_CACHE_TAG] })
  return (data as RawProject[]).map((project) => ({
    ...project,
    facts: (project.facts ?? []).map(toStat),
    sections: project.sections ?? [],
  }))
}

export async function getExperience(): Promise<ExperienceRole[]> {
  "use cache"
  const { data } = await sanityFetch({ query: EXPERIENCE_QUERY, tags: [SANITY_CACHE_TAG] })
  return data as ExperienceRole[]
}
