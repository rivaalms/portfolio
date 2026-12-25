export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devServer: { port: 3001 }, // the portfolio manager uses 3000
  modules: ['@nuxt/image'],
  image: { quality: 80 },
  // Make the pages and their pictures during the build, so the server needs no image library. That library
  // differs per processor, and the Docker image is built once for both.
  $production: { image: { provider: 'ipxStatic' } },
  nitro: { prerender: { crawlLinks: true, routes: ['/', '/sitemap.xml'] } },
  css: [
    '@fontsource-variable/imbue/standard.css',
    '@fontsource-variable/newsreader/standard.css',
    '@fontsource-variable/grenze-gotisch/index.css',
    'lenis/dist/lenis.css',
    '~/assets/main.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#d2cdc2' }],
      link: [
        // Google Search does not take SVG icons; browsers still prefer the SVG.
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
