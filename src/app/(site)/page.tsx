import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { DisciplinesMarquee } from "@/components/sections/disciplines-marquee"
import { Experience } from "@/components/sections/experience"
import { Expertise } from "@/components/sections/expertise"
import { Hero } from "@/components/sections/hero"
import { ShellBeauty } from "@/components/sections/shell-beauty"
import { Work } from "@/components/sections/work"
import { showShellBeauty } from "@/sanity/constants"
import { getExperience, getProjects, getSiteContent } from "@/sanity/queries"

export default async function Home() {
  const [content, projects, experience] = await Promise.all([getSiteContent(), getProjects(), getExperience()])

  return (
    <main>
      <Hero content={content} />
      <DisciplinesMarquee disciplines={content.disciplines} />
      <About content={content} />
      <Work projects={projects} />
      {showShellBeauty && <ShellBeauty content={content} />}
      <Expertise expertise={content.expertise} />
      <Experience experience={experience} education={content.education} certifications={content.certifications} />
      <Contact content={content} />
    </main>
  )
}
