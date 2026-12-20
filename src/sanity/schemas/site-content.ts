import { HouseIcon } from "lucide-react"
import { defineArrayMember, defineField, defineType } from "sanity"

import { defaultMetaTitle, showShellBeauty } from "../constants"

const required = <Rule extends { required: () => Rule }>(rule: Rule) => rule.required()

const stringList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
  })

const imageWithAlt = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Image description", type: "string", validation: required })],
    validation: required,
  })

// Hidden fields can't be filled in, so they must not be required or Studio blocks publishing.
const shellBeautyField = {
  group: "highlight",
  hidden: !showShellBeauty,
  validation: showShellBeauty ? required : undefined,
}

export const SITE_CONTENT_ID = "siteContent"

export const siteContent = defineType({
  name: "siteContent",
  title: "Site content",
  type: "document",
  icon: HouseIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "about", title: "About" },
    { name: "highlight", title: "Shell Beauty", hidden: !showShellBeauty },
    { name: "expertise", title: "Skills" },
    { name: "education", title: "Education" },
    { name: "contact", title: "Contact" },
    { name: "seo", title: "Search engines" },
  ],
  fields: [
    defineField({
      name: "openToWork",
      title: 'Show "Open to work" badge',
      type: "boolean",
      initialValue: true,
      group: "hero",
    }),
    defineField({ name: "heroFocus", title: "Focus line", type: "string", group: "hero", validation: required }),
    defineField({ name: "heroTagline", title: "Tagline", type: "text", rows: 3, group: "hero", validation: required }),
    { ...stringList("openTo", "Open to roles in"), group: "hero" },
    { ...imageWithAlt("headshot", "Portrait"), group: "hero" },
    {
      ...stringList("disciplines", "Scrolling disciplines banner", "The words that scroll across the red banner under the hero."),
      group: "hero",
    },

    defineField({
      name: "aboutStatement",
      title: "Opening statement",
      type: "text",
      rows: 3,
      group: "about",
      validation: required,
    }),
    defineField({
      name: "aboutParagraphs",
      title: "Paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
      group: "about",
    }),
    defineField({
      name: "aboutStats",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "fact" })],
      group: "about",
    }),

    defineField({ name: "highlightLabel", title: "Section label", type: "string", ...shellBeautyField }),
    defineField({ name: "highlightTitle", title: "Heading", type: "string", ...shellBeautyField }),
    defineField({ name: "highlightIntro", title: "Intro", type: "text", rows: 3, ...shellBeautyField }),
    defineField({
      name: "highlightStats",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "fact" })],
      ...shellBeautyField,
      validation: undefined,
    }),
    defineField({ name: "highlightNote", title: "Small print", type: "text", rows: 2, ...shellBeautyField, validation: undefined }),
    { ...imageWithAlt("highlightImage", "Screenshot"), ...shellBeautyField },
    defineField({
      name: "highlightImageCaption",
      title: "Screenshot caption",
      type: "string",
      ...shellBeautyField,
      validation: undefined,
    }),

    defineField({
      name: "expertise",
      title: "Skill areas",
      type: "array",
      group: "expertise",
      of: [
        defineArrayMember({
          type: "object",
          name: "skillArea",
          fields: [
            defineField({ name: "title", title: "Area", type: "string", validation: required }),
            stringList("skills", "Skills"),
          ],
          preview: { select: { title: "title" } },
        }),
      ],
    }),

    defineField({ name: "education", title: "Education", type: "string", group: "education", validation: required }),
    { ...stringList("certifications", "Certifications"), group: "education" },

    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().email(),
    }),
    defineField({ name: "phone", title: "Phone", type: "string", group: "contact", validation: required }),
    defineField({
      name: "linkedin",
      title: "LinkedIn URL",
      type: "url",
      group: "contact",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "cv",
      title: "CV (PDF)",
      type: "file",
      options: { accept: "application/pdf" },
      group: "contact",
      validation: required,
    }),
    defineField({ name: "location", title: "Location", type: "string", group: "contact", validation: required }),
    defineField({
      name: "contactIntro",
      title: "Contact message",
      type: "text",
      rows: 3,
      group: "contact",
      validation: required,
    }),

    defineField({
      name: "metaTitle",
      title: "Site title",
      type: "string",
      description: `Shown in the browser tab and as the headline in Google results. If left blank, the site uses "${defaultMetaTitle}".`,
      placeholder: defaultMetaTitle,
      initialValue: defaultMetaTitle,
      group: "seo",
    }),
    defineField({
      name: "metaDescription",
      title: "Site description",
      type: "text",
      rows: 3,
      description: "Shown by Google and when the site is shared.",
      group: "seo",
      validation: required,
    }),
  ],
  preview: { prepare: () => ({ title: "Site content" }) },
})
