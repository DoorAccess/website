<script setup lang="ts">
import { industries } from '~/data/pages'
const { t, local } = useLanguage()
const slug = useRoute().params.slug
const item = industries(t).find(row => row.slug === slug)
if (!item) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
const title = t(item.name + ' માટે હાજરી એપ', 'Attendance for ' + item.name.toLowerCase())
usePageSeo(title, item.intro + ' ' + item.example)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="item.intro" screen="dashboard">
      <p class="sec-lead">{{ item.example }}</p>
      <div class="ctas"><DownloadLink class="btn-dark" /><NuxtLink class="btn btn-line" :to="local('/solutions')">{{ t('બધા ઉદ્યોગો', 'All industries') }}</NuxtLink></div>
    </PageHero>
    <AppTour class="block-white" />
    <CallToAction />
  </div>
</template>
