import { site } from './app/data/site'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    'nuxt-site-config',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    'nuxt-schema-org',
  ],
  devtools: { enabled: true },
  compatibilityDate: '2026-12-01',
  telemetry: false,
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en-IN' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#FBFAF7' },
        { name: 'color-scheme', content: 'light' },
        { name: 'format-detection', content: 'telephone=no, email=no, address=no' },
      ],
    },
  },

  // Canonical URLs, sitemap, robots.txt and structured data all read this.
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL,
    name: site.name,
    description: site.description,
    defaultLocale: 'en-IN',
  },

  fonts: {
    families: [{ name: 'Manrope', provider: 'google', weights: ['300 700'], styles: ['normal'], subsets: ['latin'], global: true }],
  },

  icon: {
    mode: 'svg',
    class: 'icon',
    customCollections: [{ prefix: 'lk', dir: './app/assets/icons' }],
    clientBundle: { includeCustomCollections: true },
  },

  // Every page is rendered to static HTML at build time.
  nitro: { prerender: { crawlLinks: true, routes: ['/'], failOnError: true } },
})
