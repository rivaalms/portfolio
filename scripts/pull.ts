// Copies the published data, pictures and CV from the portfolio manager into this repository.
//   npm run pull                                   (manager on this computer)
//   PORTFOLIO_API=https://... npm run pull         (manager on a server)
// Nothing is written unless everything arrived and is complete, so a failed pull keeps the last good copy.
import { mkdir, rename, rm, writeFile } from 'node:fs/promises'
import { extname } from 'node:path'
import type { Content, Project } from '../app/data/site.ts'

type Media = { url: string, filename: string, alt: string, width?: number, mimeType?: string }
type Doc = Record<string, any>
export type Source = { profile: Doc, work: Doc[], projects: Doc[], skills: Doc[] }

// A relation to a draft arrives as a bare id instead of an object.
const filled = <T>(value: T | number | string | null | undefined): T | undefined =>
  value && typeof value === 'object' ? value as T : undefined
const names = (skills: (Doc | number)[] | null | undefined) => (skills ?? []).flatMap(s => filled<Doc>(s)?.name ?? [])
const html = (value?: string | null) => (value && value.replace(/<[^>]*>/g, '').trim() ? value : '')

export function period(start: string, end?: string | null) {
  const from = start.slice(0, 4)
  const to = end ? end.slice(0, 4) : 'now'
  return from === to ? from : `${from} to ${to}`
}

/** Turns the manager's answers into what the site shows, and lists what is missing or doubtful. */
export function convert({ profile, work, projects, skills }: Source) {
  const problems: string[] = []
  const warnings: string[] = []
  const files = new Map<string, Media>()

  const need = (value: unknown, message: string) => { if (!value) problems.push(message) }
  const text = (value: string | null | undefined, where: string) => {
    if (value?.includes('/api/media/')) problems.push(`${where}: pictures inside the text are not supported, use the picture field.`)
    return html(value)
  }
  const picture = (value: unknown, name: string, where: string) => {
    const media = filled<Media>(value as Media)
    if (!media) return
    if ((media.width ?? 1600) < 1600) warnings.push(`${where}: the picture is ${media.width}px wide, 1600px or more looks sharp.`)
    const image = `/content/${name}${extname(media.filename).toLowerCase()}`
    files.set(image, media)
    return { image, alt: media.alt }
  }

  need(profile.name, 'Profile: name is empty.')
  need(profile.headline, 'Profile: headline is empty.')
  need(profile.pitch, 'Profile: pitch is empty, it is the opening line and the description for search engines.')
  need(profile.email, 'Profile: email is empty, or "Tampilkan ke publik" is off.')

  const cv = filled<Media>(profile.cvFile)
  if (cv) files.set('/content/cv.pdf', cv)

  const content: Content = {
    profile: {
      name: profile.name,
      role: profile.headline,
      location: profile.location ?? '',
      email: profile.email,
      cv: cv ? '/content/cv.pdf' : profile.cvUrl ?? '',
      about: text(profile.bio_html, 'Profile bio'),
      portrait: picture(profile.photo, 'portrait', 'Profile photo') ?? null,
      portraitCaption: profile.photoCaption ?? '',
      pitch: profile.pitch,
      statement: profile.statement ?? '',
      workIntro: profile.workIntro ?? '',
      services: (profile.services ?? []).map(({ name, detail }: Doc) => ({ name, detail })),
      interview: (profile.interview ?? []).map(({ question, answer }: Doc) => ({ question, answer })),
      links: (profile.socialLinks ?? []).map(({ label, url }: Doc) => ({ label, url })),
    },
    tools: names(skills),
    experience: work.map(job => ({
      period: period(job.startDate, job.endDate),
      company: job.company,
      role: job.position,
      summary: text(job.description_html, `Work history "${job.position}"`),
    })),
    projects: projects.map((p): Project => {
      const where = `Project "${p.title}"`
      if (!/^[a-z0-9-]+$/.test(p.slug)) problems.push(`${where}: slug "${p.slug}" may only hold a-z, 0-9 and dashes.`)
      need(p.year, `${where}: year is empty.`)
      // The dot keeps the second picture of "shop" apart from a project called "shop-2".
      const [cover, ...pictures] = (p.images ?? []).flatMap((image: unknown, i: number) =>
        picture(image, `project-${p.slug}${i ? `.${i + 1}` : ''}`, where) ?? [])
      if (!cover) warnings.push(`${where}: has no picture, the Work page shows its result instead.`)
      const name = p.shortName || p.title
      if (name.length > 24) warnings.push(`${where}: "${name}" is long for the shelf, fill in shortName.`)
      return {
        slug: p.slug,
        name,
        highlight: Boolean(p.featured),
        title: p.title,
        summary: p.summary,
        result: p.result ?? '',
        client: p.client ?? '',
        role: p.role || filled<Doc>(p.workHistory)?.position || '',
        year: String(p.year ?? ''),
        stack: (names(p.skills).length ? names(p.skills) : p.techStack ?? []).join(', '),
        image: cover?.image ?? '',
        alt: cover?.alt ?? '',
        pictures,
        story: text(p.description_html, where),
        url: p.demoUrl ?? '',
      }
    }),
  }
  need(content.projects.some(p => p.highlight), 'Projects: none is published and featured, the front page needs at least one.')
  return { content, files, problems, warnings }
}

async function main() {
  const api = process.env.PORTFOLIO_API ?? 'http://localhost:3000'
  const get = async (path: string) => {
    const url = new URL(path, api)
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) }).catch((error) => {
      throw new Error(`Could not reach ${url}. Is the portfolio manager running? (${error.cause?.code ?? error.message})`)
    })
    if (!response.ok) throw new Error(`${url} answered ${response.status}.`)
    return response
  }
  const list = async (name: string): Promise<Doc[]> => (await (await get(`/api/${name}?limit=0`)).json()).docs

  const [profile, work, projects, skills] = await Promise.all([
    get('/api/globals/profile').then(r => r.json()), list('work-history'), list('projects'), list('skills'),
  ])
  const { content, files, problems, warnings } = convert({ profile, work, projects, skills })
  for (const warning of warnings) console.warn(`Note: ${warning}`)
  if (problems.length) throw new Error(`Not ready yet, nothing was changed:\n- ${problems.join('\n- ')}`)

  // The address inside the data is the manager's own SERVER_URL, so only its path is used.
  const downloads = await Promise.all([...files].map(async ([path, media]) => {
    const response = await get(new URL(media.url, api).pathname)
    return { path, data: Buffer.from(await response.arrayBuffer()) }
  }))
  await rm('public/content.new', { recursive: true, force: true })
  await mkdir('public/content.new')
  for (const { path, data } of downloads) await writeFile(`public/content.new/${path.split('/').pop()}`, data)
  await rm('public/content', { recursive: true, force: true })
  await rename('public/content.new', 'public/content')
  await writeFile('app/data/content.json', `${JSON.stringify(content, null, 2)}\n`)
  console.log(`Pulled ${projects.length} projects, ${work.length} jobs, ${skills.length} skills and ${downloads.length} files from ${api}.`)
}

if (import.meta.main) {
  main().catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
}
