import { defineField, defineType } from "sanity"

export const fact = defineType({
  name: "fact",
  title: "Highlight",
  type: "object",
  fields: [
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      description: 'The big figure, e.g. "152", "3+", "78.6%" or "April 2026".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'The short caption under the figure, e.g. "Survey respondents".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "countUp",
      title: "Count up animation",
      type: "boolean",
      description: "Animate the number counting up from zero. Turn this off for years, dates or words.",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "value", subtitle: "label" },
  },
})
