export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devServer: { port: 3001 }, // the portfolio manager uses 3000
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
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
