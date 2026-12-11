<script setup lang="ts">
import { site } from '~/data/site'

const route = useRoute()
const base = useSiteConfig().url

useHead({
  titleTemplate: (t) => (t ? `${t} | ${site.name}` : site.title),
  link: [{ rel: 'canonical', href: () => canonicalUrl(base, route.path) }],
})

useSeoMeta({
  description: site.description,
  keywords: site.keywords.join(', '),
  applicationName: site.name,
  ogSiteName: site.name,
  ogLocale: site.locale,
  ogType: 'website',
  ogUrl: () => canonicalUrl(base, route.path),
  twitterCard: 'summary_large_image',
})

useSchemaOrg([
  defineOrganization({ name: site.name, logo: '/icon.svg' }),
  defineWebSite({ name: site.name, inLanguage: 'en-IN' }),
  defineWebPage(),
])
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
