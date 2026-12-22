import { site } from './app/data/site'

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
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
      htmlAttrs: { lang: 'gu-IN' },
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
    url: process.env.NUXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : undefined),
    name: site.name,
    description: site.description,
    defaultLocale: 'gu-IN',
  },

  runtimeConfig: {
    public: { downloadUrl: '', contactEmail: 'app.sakshat@gmail.com' },
  },

  sitemap: { exclude: ['/'] },

  icon: {
    mode: 'svg',
    class: 'icon',
    customCollections: [{ prefix: 'lk', dir: './app/assets/icons' }],
    clientBundle: { includeCustomCollections: true },
  },

  // Every page is rendered to static HTML at build time.
  nitro: { prerender: { crawlLinks: true, routes: ['/gu', '/en'], ignore: [/^\/$/], failOnError: true } },
})
