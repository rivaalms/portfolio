import { projects, site } from '~~/app/data/site'

// Made during the build (see nitro.prerender in nuxt.config.ts)
export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'application/xml')
  const pages = ['/', '/work', ...projects.map(p => `/work/${p.slug}`)]
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(page => `<url><loc>${site.address}${page}</loc></url>`).join('\n')}
</urlset>
`
})
