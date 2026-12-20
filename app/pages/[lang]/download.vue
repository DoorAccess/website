<script setup lang="ts">
const { t, local } = useLanguage()
const { downloadUrl } = useRuntimeConfig().public
const title = t('Android માટે Shakshat', 'Shakshat for Android')
const lead = t('શરૂઆતમાં જોડાતા વપરાશકર્તાઓ માટે હાજરી આજીવન મફત છે.', 'Attendance is free for life for early users.')
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead" screen="dashboard">
      <p v-if="!downloadUrl" class="sec-lead">{{ t('ડાઉનલોડ લિંક હજી ઉપલબ્ધ નથી. લિંક તૈયાર થતાં અહીં મળશે. ત્યાં સુધી અહીં સેટઅપની રીત જુઓ.', 'The Android download link isn’t available yet. We’ll post it here when it’s ready. You can preview the setup steps below.') }}</p>
      <div class="ctas">
        <DownloadLink v-if="downloadUrl" class="btn-dark" />
        <a href="#app" class="btn" :class="downloadUrl ? 'btn-line' : 'btn-dark'">{{ t('સેટઅપ જુઓ', 'Preview setup') }} <UiIcon name="arrow" /></a>
        <NuxtLink class="btn btn-line" :to="local('/faq')">{{ t('પ્રશ્નો', 'FAQs') }}</NuxtLink>
      </div>
    </PageHero>
    <AppTour class="block-white" />
  </div>
</template>
