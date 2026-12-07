import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list"
import { BriefcaseBusinessIcon } from "lucide-react"
import { defineArrayMember, defineField, defineType } from "sanity"

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: BriefcaseBusinessIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "project" }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: 'Shown large on the case study, e.g. "The Affordability Gap."',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Page address",
      type: "slug",
      description: "Used in the case study link (/work/your-slug). Click Generate to create it from the title.",
      options: { source: "title", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "client",
      title: "Client",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sector",
      title: "Category",
      type: "string",
      description: 'e.g. "Consumer research" or "Brand strategy".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "My role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "One-line summary",
      type: "text",
      rows: 2,
      description: "Opens the case study page and is used for search engines.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Card description",
      type: "text",
      rows: 4,
      description: "The paragraph shown on the project card on the home page.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Cover image",
      type: "image",
      validation: (rule) => rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Image description",
          type: "string",
          description: "Describe the image for screen readers. Leave empty to use the project title.",
        }),
      ],
    }),
    defineField({
      name: "surface",
      title: "Image background",
      type: "string",
      description: "The colour behind the cover image.",
      options: {
        list: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "light",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "facts",
      title: "Highlights",
      type: "array",
      description: "Two key figures shown on the case study page.",
      of: [defineArrayMember({ type: "fact" })],
    }),
    defineField({
      name: "sections",
      title: "Case study sections",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "section",
          fields: [
            defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "body", title: "Text", type: "text", rows: 5, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "heading", subtitle: "body" } },
        }),
      ],
    }),
    defineField({
      name: "link",
      title: "External link",
      type: "object",
      description: "Optional, e.g. a link to the client's website or Instagram.",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "label", title: "Button text", type: "string" }),
        defineField({
          name: "href",
          title: "URL",
          type: "url",
          validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "client", media: "image" },
  },
})
