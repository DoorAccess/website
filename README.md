# Lock&Key website

Marketing site for Lock&Key: face-recognition check-in, door unlock and live attendance.
Built with Next.js (App Router, TypeScript) and plain CSS in the "Quiet Paper" brand style.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Before deploying

1. Copy `.env.example` to `.env.local` (or set it in your host) and set `NEXT_PUBLIC_SITE_URL` to the live domain.
   Canonical URLs, `sitemap.xml`, `robots.txt`, the social share card and structured data all use it.
2. Replace the demo contact link in `src/components/Sections.tsx` (`mailto:hello@example.com`).
3. Check the copy in `src/lib/content.ts` (steps, FAQ, comparison prices).

## Where things live

| Path | What it is |
|---|---|
| `src/lib/site.ts` | Site name, title, description, keywords, URL |
| `src/lib/content.ts` | All page copy: story steps, FAQ, use cases, comparison |
| `src/components/Story.tsx` | Scroll story: text on the left, sticky 3D phone on the right |
| `src/components/Phone.tsx` | The 3D phone frame (tilt, fit-to-height) |
| `src/components/Screens.tsx` | The 7 app screens shown inside the phone |
| `src/components/Sections.tsx` | Who it's for, comparison, FAQ, call to action, footer |
| `src/app/layout.tsx` | Metadata (title, description, Open Graph, Twitter, robots) |
| `src/app/page.tsx` | Page + JSON-LD structured data (Organization, WebSite, SoftwareApplication, FAQPage) |
| `src/app/opengraph-image.tsx` | Generated 1200×630 social share image |
| `src/app/robots.ts`, `sitemap.ts`, `manifest.ts`, `icon.svg` | Crawlers, sitemap, PWA manifest, favicon |

## Responsive behaviour

- Desktop (over 900px): text scrolls on the left; one 3D phone stays pinned on the right, follows the mouse and changes screen per step. It scales to fit the window height.
- Tablet and phone: each step shows its own phone under the text, and the menu collapses into a button.
