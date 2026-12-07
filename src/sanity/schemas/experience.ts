import { orderRankField, orderRankOrdering } from "@sanity/orderable-document-list"
import { BuildingIcon } from "lucide-react"
import { defineField, defineType } from "sanity"

import { experienceGroups } from "@/sanity/constants"

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  icon: BuildingIcon,
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "experience" }),
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "group",
      title: "Type",
      type: "string",
      options: { list: [...experienceGroups], layout: "radio", direction: "horizontal" },
      initialValue: "Professional",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "period",
      title: "Dates",
      type: "string",
      description: 'Written as you want it shown, e.g. "Sep 2026 to present".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: 'e.g. "Lagos" or "Remote".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "Shown when someone hovers over this role.",
    }),
  ],
  preview: {
    select: { title: "company", subtitle: "role", media: "logo" },
  },
})
