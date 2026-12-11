<script setup lang="ts">
defineProps<{
  crumbs: { name: string; href?: string }[]
  eyebrow: string
  title: [string, string]
  lead: string
  screen?: number
  glow?: string
}>()
</script>

<template>
  <section class="page-hero" :class="{ 'no-phone': screen === undefined }">
    <div class="wrap page-hero-grid">
      <div class="page-hero-text">
        <PageCrumbs :items="crumbs" />
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1 class="page-h">{{ title[0] }} <b>{{ title[1] }}</b></h1>
        <p class="page-lead">{{ lead }}</p>
        <slot />
      </div>
      <MiniPhone v-if="screen !== undefined" :screen="screen" :glow="glow" />
    </div>
  </section>
</template>
