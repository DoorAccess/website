<script setup lang="ts">
import { languages, site } from '~/data/site'

const route = useRoute()
const { lang, local } = useLanguage()
const base = useSiteConfig().url?.replace(/\/$/, '') ?? ''
const suffix = computed(() => route.path.replace(/^\/(gu|en)\b/, '').replace(/\/$/, ''))
const url = computed(() => base + local(suffix.value))
useHead(() => ({
  htmlAttrs: { lang: lang.value + '-IN' },
  titleTemplate: '%s | Shakshat',
  link: [
    { rel: 'canonical', href: url.value },
    ...languages.map(l => ({ rel: 'alternate', hreflang: l, href: base + '/' + l + suffix.value })),
    { rel: 'alternate', hreflang: 'x-default', href: base + '/gu' + suffix.value },
  ],
}))
useSeoMeta({
  applicationName: site.name, ogSiteName: site.name, ogType: 'website',
  ogLocale: () => lang.value + '_IN', ogUrl: () => url.value,
  ogImage: () => base + '/share-' + lang.value + '.png', twitterCard: 'summary_large_image',
})
useSchemaOrg([defineOrganization({ name: site.name, logo: '/icon.svg' }), defineWebSite({ name: site.name, inLanguage: ['gu-IN', 'en-IN'] })])
</script>

<template>
  <NuxtLayout>
    <NuxtPage :page-key="page => page.path" />
  </NuxtLayout>
</template>
