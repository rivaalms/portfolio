// Two sources: content.json is copied from the portfolio manager by `npm run pull`, so do not edit it by hand.
// Only the name of the newspaper, the address of the site and the press list are written here.
import content from './content.json' with { type: 'json' }

export type Project = {
  slug: string
  name: string // short, for the spines on the Work page
  highlight: boolean // also show it on the front page
  title: string
  summary: string
  result: string
  client: string
  role: string
  year: string
  stack: string
  image: string // empty when the project has no picture
  alt: string
  pictures: { image: string, alt: string }[] // the ones after the first, shown with the story
  story: string // HTML
  url: string
}

export type Content = {
  profile: {
    name: string
    role: string
    location: string
    email: string
    cv: string
    about: string // HTML
    portrait: { image: string, alt: string } | null
    portraitCaption: string
    pitch: string // the opening line, also the description for search engines
    statement: string // the large quote in About
    workIntro: string
    services: { name: string, detail: string }[]
    interview: { question: string, answer: string }[]
    links: { label: string, url: string }[]
  }
  tools: string[]
  experience: { period: string, company: string, role: string, summary: string }[] // summary is HTML
  projects: Project[]
}

// Most recent job first. Projects keep the manager's order, and the first highlight is also the lead story.
export const { profile, tools, experience, projects } = content as Content

// An empty text or list hides its place on the page.
export const site = {
  ...profile,
  tools,
  paper: 'The Portfolio Post',
  address: 'https://rivaalmero.me', // also in public/robots.txt
  // Awards, talks, articles. The column stays hidden while this list is empty.
  press: [] as { year: string, title: string, where: string, url: string }[],
}
