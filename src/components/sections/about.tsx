import { FadeIn } from "@/components/motion/fade-in"
import { ScrubText } from "@/components/motion/scrub-text"
import { SectionLabel } from "@/components/section-header"
import { StatList } from "@/components/stat-list"
import { Badge } from "@/components/ui/badge"
import type { SiteContent } from "@/sanity/queries"

export function About({ content }: { content: SiteContent }) {
  return (
    <section id="about" className="px-5 py-28 md:px-10 md:py-40">
      <SectionLabel label="About me" className="mb-10" />

      <ScrubText className="font-display max-w-[22ch] text-[clamp(2.25rem,5.2vw,5.5rem)] leading-[1.02]">
        {content.aboutStatement}
      </ScrubText>

      <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-12 md:gap-10">
        <StatList stats={content.aboutStats} className="order-last self-start md:order-none md:sticky md:top-32 md:col-span-5" />

        <FadeIn
          stagger
          className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7"
        >
          {content.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Badge variant="secondary" className="h-auto self-start px-4 py-2 text-sm whitespace-normal">
            {content.education}
          </Badge>
        </FadeIn>
      </div>
    </section>
  )
}
