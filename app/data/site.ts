// Two sources: content.json is copied from the portfolio manager by `npm run pull`, so do not edit it by hand.
// The words that belong to this newspaper only are written here. They are SAMPLE text: replace them before you publish.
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
  image: string
  alt: string
  story: string // HTML
  url: string
}

export type Content = {
  profile: {
    name: string
    role: string
    location: string
    availability: string
    email: string
    cv: string
    about: string // HTML
    portrait: { image: string, alt: string } | null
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
  pitch: 'Say in one sentence what you make, and who you make it for.',
  workIntro: 'One or two sentences on what ties these projects together, and the kind of work you would like to do next.',
  statement: 'Write the one line you want people to repeat about you after they close this page.',
  portraitCaption: 'Say where this was taken, or what you were working on.',
  services: [
    { name: 'First service', detail: 'What the client gets at the end.' },
    { name: 'Second service', detail: 'What the client gets at the end.' },
    { name: 'Third service', detail: 'What the client gets at the end.' },
  ],
  // Shown as questions and answers in the About section.
  interview: [
    { question: 'What kind of work do you want next?', answer: 'Name the role or the project you are hoping for. It is the first thing a recruiter or client needs to know.' },
    { question: 'How do you start a project?', answer: 'Describe your first week: who you talk to, what you make first, and when the client sees something.' },
    { question: 'What do colleagues come to you for?', answer: 'Pick one strength and back it up with a short example.' },
    { question: 'What do you do away from the screen?', answer: 'Something true and specific. It gives people an easy way to start the conversation.' },
  ],
  // Awards, talks, articles. The column stays hidden while this list is empty.
  press: [
    { year: '2026', title: 'Award, talk or article', where: 'Who gave it or published it', url: '' },
    { year: '2025', title: 'Award, talk or article', where: 'Who gave it or published it', url: '' },
  ],
}
