import { site } from '~/data/site'

type Crumb = { name: string; path: string }

/* Title, description, social cards and breadcrumb data for an inner page. */
export function usePageSeo({ title, description, crumbs }: { title: string; description: string; crumbs: Crumb[] }) {
  useSocial(`${title} | ${site.name}`, description)
  useSeoMeta({ title, description })
  useSchemaOrg([
    defineBreadcrumb({
      itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c) => ({ name: c.name, item: c.path })),
    }),
  ])
}

export function useSocial(title: string, description: string) {
  const image = canonicalUrl(useSiteConfig().url, '/og.png')
  useSeoMeta({
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogImageAlt: "Lock&Key: your office door now knows who's in",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
}

export function canonicalUrl(base: string | undefined, path: string) {
  const root = (base ?? '').replace(/\/$/, '')
  return path === '/' ? `${root}/` : root + path.replace(/\/$/, '')
}
