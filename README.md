# Shakshat website (Nuxt)

Nuxt 4 version of the Shakshat marketing site. Same pages, text and design as the Next.js site.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # serve the production build
npm run lint
npm run typecheck
```

## Before deploying

1. Set `NUXT_PUBLIC_SITE_URL` to the live domain, both at build time and at run time. Canonical links, the sitemap, robots.txt, social cards and structured data use it.
2. Change the contact email in `app/data/site.ts`.

## Modules

| Module | Job | Next.js equivalent |
|---|---|---|
| `@nuxt/fonts` | Self-hosted Manrope | `next/font` |
| `@nuxt/icon` | Icons from `app/assets/icons` (`lk:name`) | hand-written Icon component |
| `@nuxtjs/sitemap` | `/sitemap.xml` | `sitemap.ts` |
| `@nuxtjs/robots` | `/robots.txt` and robots meta tag | `robots.ts` |
| `nuxt-schema-org` | JSON-LD structured data | hand-written JSON-LD |
| `nuxt-site-config` | One site URL and name for the SEO modules | `metadataBase` |
| `@nuxt/eslint` | Linting | `eslint-config-next` |

## Where things live

| Path | What it is |
|---|---|
| `app/data/` | All copy: site details, home story, FAQ, features, solutions |
| `app/pages/` | One file per page |
| `app/components/ScrollStory.vue` | Home scroll story with the sticky phone |
| `app/components/PhoneDevice.vue` | The 3D phone |
| `app/components/screens/` | The six app screens inside the phone |
| `app/composables/usePageSeo.ts` | Title, description, social and breadcrumb tags per page |
| `app/assets/css/main.css` | All styles |

`nuxt` and `nuxt-schema-org` are pinned: newer releases need Node 22.22 or later.
