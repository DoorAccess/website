import { languages } from '~/data/site'

export default defineNuxtRouteMiddleware((to) => {
  if (languages.some(lang => lang === to.params.lang)) return
  // Keep unprefixed links from the original website working.
  if (/^\/(?:privacy-policy|delete-account|terms|compare|contact|faq|features|how-it-works|download|solutions(?:\/[\w-]+)?)?\/?$/.test(to.path)) {
    const lang = useCookie('shakshat-language').value === 'en' ? 'en' : 'gu'
    if (import.meta.server) useResponseHeader('Cache-Control').value = 'private, no-store'
    return navigateTo({ path: '/' + lang + to.path.replace(/\/$/, ''), query: to.query, hash: to.hash }, { redirectCode: 302 })
  }
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
})
