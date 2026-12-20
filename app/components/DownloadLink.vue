<script setup lang="ts">
const { t, local } = useLanguage()
const url = useRuntimeConfig().public.downloadUrl
</script>

<template>
  <NuxtLink :to="url || local('/download')" class="btn">
    {{ t('મફત ડાઉનલોડ કરો', 'Download free') }}
    <svg width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
  </NuxtLink>
</template>
