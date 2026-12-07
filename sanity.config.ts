"use client"

import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import { dataset, projectId } from "@/sanity/env"
import { schemaTypes } from "@/sanity/schemas"
import { structure } from "@/sanity/structure"

const singletonTypes = new Set(["siteContent"])
const singletonActions = new Set(["publish", "discardChanges", "restore"])

export default defineConfig({
  name: "faith-portfolio",
  title: "Faith's Portfolio",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
  plugins: [structureTool({ structure })],
})
