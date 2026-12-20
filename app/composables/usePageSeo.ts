export function usePageSeo(title: string, description: string) {
  useSeoMeta({
    title, description, ogTitle: title + ' | Shakshat', ogDescription: description,
    twitterTitle: title + ' | Shakshat', twitterDescription: description,
  })
}
