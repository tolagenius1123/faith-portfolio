import type { Project } from "@/sanity/queries"

export const projectSurface: Record<Project["surface"], string> = {
  light: "bg-paper",
  dark: "bg-black",
}
