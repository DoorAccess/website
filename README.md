# Shakshat website

Nuxt 4 marketing site for Android attendance in Gujarat. Use Node 22 and npm.

## Development

    npm ci
    npm run dev
    npm run lint
    npm run typecheck
    npm run build
    npm run preview

## Release configuration

Use the Node or Vercel Nuxt preset. The localized pages are prerendered. The root and old unprefixed URLs use a server redirect, so keep the Nuxt server enabled. Set the following public variables before building. Rebuild after changing them.

- `NUXT_PUBLIC_SITE_URL` is the live HTTPS origin for canonical links, social cards, structured data and sitemap. Falls back to the Vercel production domain if provided.
- `NUXT_PUBLIC_DOWNLOAD_URL` is the official Android download URL. Until set, the buttons open the localized availability page with setup steps.
- `NUXT_PUBLIC_CONTACT_EMAIL` is the support inbox. Until set, the contact page shows a notice and help links. When configured, the form opens a draft in the visitor's email app.

## Content

- The root defaults to /gu. Choosing English or Gujarati stores a first-party preference for one year. Explicit /gu and /en URLs take precedence.
- app/pages/[lang] contains both language versions of each page. app/data/content.ts holds the attendance story, guided setup and FAQ. app/data/pages.ts holds industry examples.
- public/tour contains Compose previews rendered with sample data and an illustrative camera subject. The monthly export illustration lives in PhoneDevice.vue. Local Manrope and Noto Sans Gujarati font files and licenses are in public/fonts.
- The desktop phone stays upright while its content follows the text. On small screens each section has its own inline preview.
- Before release, verify both language URLs, the remembered redirect at /, /sitemap.xml, download and contact configuration, and the terms of the lifetime attendance offer for early users.

### Legal drafts

Review `app/data/legal.json` in both languages before publishing. Confirm the operator, data handling, deletion scope and timelines including backups. Set NUXT_PUBLIC_CONTACT_EMAIL to a monitored address before building. The Delete Account link opens an email draft for manual review and sending. Verify delivery and the support process separately. Update the Android legal resources from the same copy.
