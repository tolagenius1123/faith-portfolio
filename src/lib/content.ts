export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
]

export type Stat = {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  label: string
}

export type Fact = {
  text: string
  label: string
}
