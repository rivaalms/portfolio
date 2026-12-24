import assert from 'node:assert/strict'
import test from 'node:test'
import { convert, period, type Source } from '../scripts/pull.ts'

const picture = { url: 'http://elsewhere:3000/api/media/file/shot.PNG', filename: 'shot.PNG', alt: 'A screen', width: 1920 }
const project = { title: 'Online shop', slug: 'online-shop', summary: 'A shop.', year: 2026, featured: true, images: [picture] }
const source = (change: Partial<Source> = {}): Source => ({
  profile: { name: 'A', headline: 'Developer', email: 'a@example.com', pitch: 'I build things.', phone: '0800' }, work: [], projects: [project], skills: [], ...change,
})

test('empty optional fields fall back or stay empty, and the phone number is left out', () => {
  const { content, files, problems } = convert(source())
  assert.deepEqual(problems, [])
  const [p] = content.projects
  assert.deepEqual([p!.name, p!.year, p!.client, p!.role, p!.image], ['Online shop', '2026', '', '', '/content/project-online-shop.png'])
  assert.deepEqual([...files.keys()], ['/content/project-online-shop.png'])
  assert.equal(content.profile.portrait, null)
  assert.doesNotMatch(JSON.stringify(content), /0800/)
})

test('the texts of the site come from the profile, and empty ones stay empty', () => {
  const services = [{ id: '1', name: 'Web', detail: 'Pages.' }]
  const filled = convert(source({ profile: { ...source().profile, statement: 'Hi', services } })).content.profile
  assert.deepEqual([filled.pitch, filled.statement, filled.services], ['I build things.', 'Hi', [{ name: 'Web', detail: 'Pages.' }]])
  const empty = convert(source({ profile: { ...source().profile, statement: null, photoCaption: null, workIntro: null } })).content.profile
  assert.deepEqual([empty.statement, empty.portraitCaption, empty.workIntro, empty.services, empty.interview], ['', '', '', [], []])
})

test('an uploaded CV is copied and wins over the CV link', () => {
  const profile = { ...source().profile, cvUrl: 'https://example.com/cv' }
  const cvFile = { url: 'http://elsewhere:3000/api/media/file/My%20CV.pdf', filename: 'My CV.pdf', alt: '' }
  const uploaded = convert(source({ profile: { ...profile, cvFile } }))
  assert.equal(uploaded.content.profile.cv, '/content/cv.pdf')
  assert.equal(uploaded.files.get('/content/cv.pdf'), cvFile)
  for (const none of [undefined, null, 7]) {
    assert.equal(convert(source({ profile: { ...profile, cvFile: none } })).content.profile.cv, 'https://example.com/cv')
  }
})

test('role comes from the job, the employer is never called the client, and draft relations are skipped', () => {
  const { content } = convert(source({
    projects: [
      { ...project, workHistory: { company: 'Employer', position: 'Engineer' }, skills: [{ name: 'Vue' }, 7], techStack: ['Go'] },
      { ...project, slug: 'b', workHistory: 3, skills: [7], techStack: ['Go', 'Vue'] },
    ],
    skills: [{ name: 'Vue' }],
  }))
  const [a, b] = content.projects
  assert.deepEqual([a!.role, a!.client, a!.stack], ['Engineer', '', 'Vue'])
  assert.deepEqual([b!.role, b!.stack], ['', 'Go, Vue'])
  assert.deepEqual(content.tools, ['Vue'])
})

test('everything that blocks publishing is reported at once', () => {
  const { problems } = convert(source({
    profile: { name: 'A', headline: 'Developer', bio_html: '<img src="http://x/api/media/file/a.png">' },
    projects: [{ ...project, slug: '../up', year: null, images: [], featured: false }],
  }))
  for (const word of ['email', 'pitch', 'inside the text', 'slug', 'year', 'featured']) {
    assert.ok(problems.some(p => p.includes(word)), word)
  }
})

test('a project without a picture is let through with a note', () => {
  const { content, problems, warnings } = convert(source({ projects: [{ ...project, images: [] }] }))
  assert.deepEqual(problems, [])
  assert.equal(content.projects[0]!.image, '')
  assert.ok(warnings.some(w => w.includes('no picture')))
})

test('every picture is copied: the first is the cover, drafts are skipped', () => {
  const { content, files } = convert(source({ projects: [{ ...project, images: [picture, 7, { ...picture, alt: 'Another' }] }] }))
  const [p] = content.projects
  assert.equal(p!.image, '/content/project-online-shop.png')
  assert.deepEqual(p!.pictures, [{ image: '/content/project-online-shop.3.png', alt: 'Another' }])
  assert.equal(files.size, 2)
})

test('periods', () => {
  assert.equal(period('2024-01-01T12:00:00.000Z'), '2024 to now')
  assert.equal(period('2020-03-01T12:00:00.000Z', '2022-01-01T12:00:00.000Z'), '2020 to 2022')
  assert.equal(period('2020-03-01T12:00:00.000Z', '2020-09-01T12:00:00.000Z'), '2020')
})
