<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <div>
    <a class="skip" href="#main">{{ t('મુખ્ય માહિતી પર જાઓ', 'Skip to content') }}</a>
    <SiteNav />
    <main id="main"><slot /></main>
    <SiteFooter />
  </div>
</template>
