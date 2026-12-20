import type { Language } from '~/data/site'

export function useLanguage() {
  const route = useRoute()
  const lang = computed<Language>(() => route.params.lang === 'en' ? 'en' : 'gu')
  const t = (gu: string, en: string) => lang.value === 'gu' ? gu : en
  const local = (suffix = '') => '/' + lang.value + suffix
  return { lang, t, local }
}
