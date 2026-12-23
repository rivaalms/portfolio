// Everything the visitor reads lives here. All of it is SAMPLE text: replace it before you publish.

export const site = {
  paper: 'The Portfolio Post',
  name: 'Your Name',
  role: 'Your job title',
  pitch: 'Say in one sentence what you make, and who you make it for.',
  location: 'Your City',
  availability: 'Available for work',
  email: 'you@example.com',
  cv: '', // for example '/cv.pdf', with the file in public/. The link stays hidden while this is empty.
  workIntro: 'One or two sentences on what ties these projects together, and the kind of work you would like to do next.',
  statement: 'Write the one line you want people to repeat about you after they close this page.',
  portrait: { image: '/images/portrait.png', alt: 'Sample portrait', caption: 'Say where this was taken, or what you were working on.' },
  about: [
    'Open with the work you want more of. A recruiter decides within a few lines whether to keep reading, so put your role, your years of experience and your strongest field right here.',
    'Use the second paragraph for how you work: who you have worked with, which part of a project you own, and what a client can expect from the first week to the launch.',
  ],
  services: [
    { name: 'First service', detail: 'What the client gets at the end.' },
    { name: 'Second service', detail: 'What the client gets at the end.' },
    { name: 'Third service', detail: 'What the client gets at the end.' },
  ],
  tools: ['Tool one', 'Tool two', 'Tool three', 'Tool four', 'Tool five', 'Tool six'],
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
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com' },
    { label: 'GitHub', url: 'https://github.com' },
  ],
}

// Most recent first.
export const experience = [
  { period: '2024 to now', company: 'Current company', role: 'Your role', summary: 'What you are responsible for, and one result you are proud of.' },
  { period: '2022 to 2024', company: 'Previous company', role: 'Your role', summary: 'What you built or led there, and what changed because of it.' },
  { period: '2020 to 2022', company: 'First company', role: 'Your role', summary: 'What you learned there that you still use today.' },
]

export type Project = {
  slug: string
  name: string // short, for the spines on the Work page
  highlight?: boolean // also show it on the front page
  title: string
  summary: string
  result: string
  client: string
  role: string
  year: string
  stack: string
  image: string
  alt: string
  story: string[]
  url?: string
}

const story = [
  'Start with the problem. Who was the client, what was not working, and why did it matter to them? Two or three sentences are enough for someone who has never heard of the project.',
  'Then your part. Name the decisions you made yourself and the reason behind each one. If you worked in a team, say who did what, because a recruiter will ask.',
  'Close with what changed. Use a number if you have one, a quote from the client if you do not, and one thing you would do differently today.',
]

// The Work page lists all of them in this order. The first highlight is also the lead story at the top of the front page.
export const projects: Project[] = [
  {
    slug: 'project-one',
    name: 'Project one',
    highlight: true,
    title: 'Your best project goes on the front page',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here: what got faster, bigger or easier for the client.',
    client: 'Client name', role: 'Your role', year: '2026', stack: 'Nuxt, GSAP',
    image: '/images/sample-1.png', alt: 'Sample picture: two spheres on a table', story, url: 'https://example.com',
  },
  {
    slug: 'project-two',
    name: 'Project two',
    highlight: true,
    title: 'Second project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2026', stack: 'Tools you used',
    image: '/images/sample-2.png', alt: 'Sample picture: hills under a low sun', story,
  },
  {
    slug: 'project-three',
    name: 'Project three',
    highlight: true,
    title: 'Third project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2025', stack: 'Tools you used',
    image: '/images/sample-3.png', alt: 'Sample picture: a flight of steps', story,
  },
  {
    slug: 'project-four',
    name: 'Project four',
    highlight: true,
    title: 'Fourth project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2025', stack: 'Tools you used',
    image: '/images/sample-4.png', alt: 'Sample picture: a row of arches', story,
  },
  {
    slug: 'project-five',
    name: 'Project five',
    title: 'Fifth project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2024', stack: 'Tools you used',
    image: '/images/sample-5.png', alt: 'Sample picture: a spiral', story,
  },
  {
    slug: 'project-six',
    name: 'Project six',
    title: 'Sixth project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2024', stack: 'Tools you used',
    image: '/images/sample-2.png', alt: 'Sample picture: hills under a low sun', story,
  },
  {
    slug: 'project-seven',
    name: 'Project seven',
    title: 'Seventh project headline',
    summary: 'One sentence on what it is and who uses it.',
    result: 'Put the outcome here.',
    client: 'Client name', role: 'Your role', year: '2023', stack: 'Tools you used',
    image: '/images/sample-4.png', alt: 'Sample picture: a row of arches', story,
  },
]
