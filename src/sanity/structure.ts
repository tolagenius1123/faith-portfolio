import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list"
import { BriefcaseBusinessIcon, BuildingIcon, HouseIcon } from "lucide-react"
import type { StructureResolver } from "sanity/structure"

import { SITE_CONTENT_ID } from "@/sanity/schemas/site-content"

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Website content")
    .items([
      S.listItem()
        .title("Site content")
        .icon(HouseIcon)
        .child(S.document().schemaType("siteContent").documentId(SITE_CONTENT_ID).title("Site content")),
      S.divider(),
      orderableDocumentListDeskItem({ type: "project", title: "Projects", icon: BriefcaseBusinessIcon, S, context }),
      orderableDocumentListDeskItem({ type: "experience", title: "Experience", icon: BuildingIcon, S, context }),
    ])
