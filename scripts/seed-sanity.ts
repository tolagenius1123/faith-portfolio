import { createReadStream } from "node:fs"
import path from "node:path"
import { getCliClient } from "sanity/cli"

import { defaultMetaTitle } from "../src/sanity/constants"

const client = getCliClient({ apiVersion: "2025-02-19" })

const uploadCache = new Map<string, string>()

async function upload(kind: "image" | "file", publicPath: string) {
  const cached = uploadCache.get(publicPath)
  if (cached) return cached
  const filePath = path.join(process.cwd(), "public", publicPath)
  const asset = await client.assets.upload(kind, createReadStream(filePath), { filename: path.basename(filePath) })
  uploadCache.set(publicPath, asset._id)
  return asset._id
}

async function image(publicPath: string, alt?: string) {
  return { _type: "image", asset: { _type: "reference", _ref: await upload("image", publicPath) }, ...(alt && { alt }) }
}

async function file(publicPath: string) {
  return { _type: "file", asset: { _type: "reference", _ref: await upload("file", publicPath) } }
}

const withKeys = <T extends object>(items: T[]) =>
  items.map((item, index) => ({ _key: `k${index}`, ...item }))

const fact = (value: string, label: string, countUp = true) => ({ _type: "fact", value, label, countUp })

const rank = (index: number) => `0|${(100000 + index * 1000).toString(36)}:`

type SeedProject = {
  client: string
  sector: string
  title: string
  slug: string
  summary: string
  facts: ReturnType<typeof fact>[]
  sections: { heading: string; body: string }[]
  description: string
  role: string
  image: string
  surface: "light" | "dark"
  link?: { label: string; href: string }
}

const projects: SeedProject[] = [
  {
    client: "Galaxy Jay Realty",
    sector: "Consumer research",
    title: "The Affordability Gap.",
    slug: "affordability-gap",
    summary: "Consumer research on the barriers influencing homeownership among salaried professionals in Lagos.",
    facts: [fact("152", "Survey respondents"), fact("2024", "Project year", false)],
    sections: [
      {
        heading: "Context",
        body: "Understanding the financial and behavioural barriers facing prospective buyers was essential to identifying more relevant market segments and communication opportunities.",
      },
      {
        heading: "Research approach",
        body: "Primary research involving 152 civil servants in Lagos explored affordability, mortgage awareness, purchasing intentions and concerns around documentation, location and infrastructure. Survey responses were considered alongside buyer enquiries and property inspection feedback.",
      },
      {
        heading: "My contribution",
        body: "As Market Research Associate, I conducted consumer research, analysed responses and translated the findings into recommendations for audience segmentation, property positioning and clearer communication of financing and flexible payment options.",
      },
      {
        heading: "Strategic relevance",
        body: "The research informed more specific buyer communications and highlighted where knowledge gaps, affordability concerns and trust could affect purchase decisions.",
      },
    ],
    description:
      "Primary research with 152 civil servants in Lagos on affordability, mortgage awareness and purchase intentions. The findings shaped audience segmentation, property positioning and clearer communication of financing and flexible payment options.",
    role: "Market Research Associate",
    image: "/images/project-affordability.jpg",
    surface: "light",
  },
  {
    client: "Galaxy Jay Realty",
    sector: "Market opportunity",
    title: "Beyond Ownership.",
    slug: "beyond-ownership",
    summary: "Exploring property opportunities beyond conventional homeownership.",
    facts: [fact("2024", "Project year", false), fact("Real estate", "Industry", false)],
    sections: [
      {
        heading: "Context",
        body: "Property decisions are shaped by more than the desire to own a home. Different buyers evaluate property through income potential, utility, affordability and long-term value.",
      },
      {
        heading: "Research focus",
        body: "The project explored interest in alternative uses of property, including agricultural leasing and short-let management, and considered implications for product positioning.",
      },
      {
        heading: "My contribution",
        body: "I supported the research and interpretation of consumer preferences to inform market opportunity discussions and differentiated positioning for property-related offerings.",
      },
      {
        heading: "Strategic relevance",
        body: "The findings offered a way to frame property around practical consumer objectives and prospective income opportunities, rather than ownership alone.",
      },
    ],
    description:
      "Explored interest in property beyond conventional homeownership, including agricultural leasing and short-let management, framing property around income potential and long-term value to inform differentiated positioning.",
    role: "Research and positioning",
    image: "/images/project-ownership.jpg",
    surface: "light",
  },
  {
    client: "Twentiies",
    sector: "Brand strategy",
    title: "Reframing Brand Relevance.",
    slug: "reframing-brand-relevance",
    summary: "Audience-led brand communication for a fashion business establishing relevance in Kigali.",
    facts: [fact("406", "Distinct clients in one year"), fact("2025", "Project start", false)],
    sections: [
      {
        heading: "Context",
        body: "As a Nigerian fashion brand operating in Kigali, Twentiies needed communications that reflected its market and the preferences of its audience.",
      },
      {
        heading: "Approach",
        body: "Consumer preferences, client enquiries and purchasing behaviour informed audience-focused content and brand messaging.",
      },
      {
        heading: "My contribution",
        body: "As Brand Content Strategist, I researched local market characteristics, developed relevant communication approaches and evaluated client feedback to refine brand positioning.",
      },
      {
        heading: "Result",
        body: "Brand and content activity contributed to a portfolio of 406 distinct clients within one year. This is a cumulative client figure rather than a claim of direct campaign attribution.",
      },
    ],
    description:
      "Audience-led brand communication for a Nigerian fashion brand establishing relevance in Kigali. Local market research and client feedback refined positioning, as the brand grew to 406 distinct clients within one year.",
    role: "Brand Content Strategist",
    image: "/images/project-brand-relevance.jpg",
    surface: "dark",
    link: { label: "Visit Twentiies", href: "https://www.instagram.com/twentiies_/" },
  },
  {
    client: "Twentiies",
    sector: "Strategic communications",
    title: "Kwibuka 32.",
    slug: "kwibuka-32",
    summary: "A commemorative brand communication initiative grounded in cultural sensitivity and respect.",
    facts: [fact("95", "Client responses"), fact("April 2026", "Campaign", false)],
    sections: [
      {
        heading: "Context",
        body: "Kwibuka is a period of national remembrance in Rwanda. Any brand communication during this period required sensitivity, restraint and an understanding of its significance.",
      },
      {
        heading: "Approach",
        body: "The initiative used respectful storytelling and commemorative visuals rather than promotional language to acknowledge the country's history and express solidarity with the community.",
      },
      {
        heading: "My contribution",
        body: "I conceptualised the messaging and creative direction for the commemorative communication, aligning tone and visuals with the moment.",
      },
      {
        heading: "Audience response",
        body: "The campaign received 95 client responses, including expressions of appreciation and solidarity. The purpose was respectful engagement, not commercial conversion.",
      },
    ],
    description:
      "A commemorative campaign for Rwanda's national period of remembrance, built on respectful storytelling and restrained visuals rather than promotional language. It drew 95 client responses, many expressing appreciation and solidarity.",
    role: "Messaging and creative direction",
    image: "/images/project-kwibuka.jpg",
    surface: "dark",
  },
]

const experience = [
  {
    group: "Professional",
    company: "Shell Beauty",
    role: "Consumer Marketing Executive",
    period: "Sep 2026 to present",
    location: "Remote",
    summary:
      "Develop consumer-focused campaigns for a multi-brand beauty and fashion retailer, contributing to 138,295 cumulative social views. Analyse enquiries and engagement trends to shape product positioning and promotional messaging.",
    logo: "/images/logo-shell-beauty.jpg",
  },
  {
    group: "Professional",
    company: "Twentiies",
    role: "Brand Content Strategist",
    period: "Feb 2025 to Jun 2026",
    location: "Remote",
    summary:
      "Researched market preferences and developed culturally relevant brand communications for the Kigali fashion market. Contributed to engagement with 406 distinct clients in one year and conceptualised the Kwibuka 32 commemorative initiative.",
    logo: "/images/logo-twentiies.jpg",
  },
  {
    group: "Professional",
    company: "Galaxy Jay Realty",
    role: "Market Research Associate",
    period: "Jan 2023 to Jan 2025",
    location: "Lagos",
    summary:
      "Researched housing affordability, mortgage awareness and purchasing behaviour among 152 civil servants in Lagos. Analysed survey and buyer feedback to inform audience segmentation, positioning and marketing communications.",
    logo: "/images/logo-galaxy-jay.jpg",
  },
  {
    group: "Volunteer",
    company: "Federal Road Safety Corps",
    role: "Assistant Project Coordinator",
    period: "Apr to Oct 2022",
    location: "Abeokuta",
    summary:
      "Assisted the Public Education Department with coordination and helped organise public lectures and outreach activities.",
    logo: "/images/logo-frsc.jpg",
  },
]

async function siteContentDocument() {
  return {
    _id: "siteContent",
    _type: "siteContent",
    openToWork: true,
    heroFocus: "Market research · Consumer insights · Brand strategy",
    heroTagline:
      "Research, audience insight and brand strategy across real estate and fashion, from consumer studies to market positioning.",
    openTo: (["Market research", "Consumer insights", "Brand strategy"]),
    headshot: await image("/images/faith-headshot.jpg", "Portrait of Okpe Faith Oloh"),
    disciplines: ([
      "Market research",
      "Consumer insights",
      "Audience segmentation",
      "Brand strategy",
      "Strategic communications",
      "Digital marketing",
    ]),
    aboutStatement:
      "I'm Faith, a market research and brand strategy professional based in Lagos, with over three years across consumer research, market analysis and strategic communications.",
    aboutParagraphs: ([
      "My work involves investigating purchasing behaviour, identifying market opportunities and developing audience-informed communication recommendations.",
      "At Galaxy Jay Realty, I researched housing affordability, mortgage awareness and purchasing behaviour among 152 civil servants in Lagos, then translated the findings into recommendations for audience segmentation, property positioning and marketing communications.",
      "At Twentiies, I researched the Kigali fashion market and developed culturally relevant brand communications, contributing to engagement with 406 distinct clients in one year and conceptualising the Kwibuka 32 commemorative initiative.",
      "I hold a Bachelor of Arts in Theatre and Media Studies from the University of Calabar, where I developed a sharp understanding of audiences and of how people respond to information.",
    ]),
    aboutStats: withKeys([
      fact("152", "Survey respondents in Lagos housing research"),
      fact("406", "Distinct clients engaged at Twentiies in one year"),
      fact("3+", "Years across research and brand strategy"),
      fact("95", "Client responses to Kwibuka 32"),
    ]),
    highlightLabel: "Shell Beauty",
    highlightTitle: "Audience reach, measured.",
    highlightIntro:
      "I manage social media communication for Shell Beauty, an e-commerce brand. Instagram insights for 24 Sep to 23 Oct 2026.",
    highlightStats: withKeys([
      fact("25,347", "Views in 30 days"),
      fact("78.6%", "Of views from non-followers"),
      fact("9,659", "Viewers reached"),
      fact("+45", "Net new followers"),
    ]),
    highlightNote: "Account-level figures for the brand's Instagram, not results attributed solely to my work.",
    highlightImage: await image(
      "/images/shell-beauty-insights.jpg",
      "Instagram insights for Shell Beauty showing 25,347 views and 45 net new followers"
    ),
    highlightImageCaption: "Instagram insights · 30 days",
    expertise: withKeys([
      { title: "Market research", skills: ["Consumer research", "Survey research", "Market analysis", "Purchasing behaviour"] },
      { title: "Consumer insights", skills: ["Audience segmentation", "Feedback analysis", "Market opportunity", "Buyer research"] },
      { title: "Brand strategy", skills: ["Brand positioning", "Strategic communications", "Brand messaging", "Copywriting"] },
      { title: "Digital marketing", skills: ["Social media", "Promotional content", "Paid campaigns", "Content scheduling"] },
      { title: "Customer experience", skills: ["Client relations", "Service follow-up", "CRM fundamentals"] },
      {
        title: "Tools",
        skills: [
          "Microsoft Excel",
          "Google Forms",
          "Meta Ads Manager",
          "Meta Business Suite",
          "Canva",
          "CapCut",
          "Hootsuite",
          "Buffer",
          "Google Analytics",
          "Microsoft Office",
          "Google Workspace",
        ],
      },
    ]).map((area) => ({ _type: "skillArea", ...area })),
    education: "B.A. Theatre and Media Studies, University of Calabar, 2023",
    certifications: ([
      "CU Boulder · Strategic Communication Campaigns",
      "IE Business School · Market Research and Consumer Behavior",
      "HubSpot · Social Media Marketing",
      "Meta · Advertising with Meta",
      "HubSpot · Email Marketing",
      "IBM · Project Management",
      "Illinois Tech · Operations",
      "ALX Africa · Admin Professional",
      "CVS Health · Customer Service",
      "CU Boulder · Workplace Communication",
    ]),
    email: "okpefaitholoh@gmail.com",
    phone: "+234 810 856 9408",
    linkedin: "https://www.linkedin.com/in/okpe-faith",
    cv: await file("/Okpe_Faith_Oloh_CV.pdf"),
    location: "Lagos, Nigeria",
    contactIntro:
      "I welcome conversations about roles and projects in market research, consumer insights and brand strategy.",
    metaTitle: defaultMetaTitle,
    metaDescription:
      "Okpe Faith Oloh is a market research and brand strategy professional based in Lagos, working across consumer research, audience insight and strategic communications in real estate and fashion.",
  }
}

async function seed() {
  const transaction = client.transaction()

  transaction.createOrReplace(await siteContentDocument())

  for (const [index, { slug, image: imagePath, facts, sections, ...project }] of projects.entries()) {
    transaction.createOrReplace({
      _id: `project-${slug}`,
      _type: "project",
      orderRank: rank(index),
      ...project,
      slug: { _type: "slug", current: slug },
      image: await image(imagePath),
      facts: withKeys(facts),
      sections: withKeys(sections).map((section) => ({ _type: "section", ...section })),
    })
  }

  for (const [index, { logo, ...role }] of experience.entries()) {
    transaction.createOrReplace({
      _id: `experience-${role.company.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-")}`,
      _type: "experience",
      orderRank: rank(index),
      ...role,
      logo: await image(logo),
    })
  }

  await transaction.commit()
  console.log(`Seeded site content, ${projects.length} projects and ${experience.length} experience entries.`)
}

seed().catch((error) => {
  console.error(error)
  process.exit(1)
})
