<script setup lang="ts">
const { t, local } = useLanguage()
defineProps<{ title: string, lead: string, screen?: string }>()
</script>

<template>
  <section class="wrap inner" :class="{ illustrated: screen }">
    <div>
      <NuxtLink :to="local()" class="home-link">← {{ t('હોમ', 'Home') }}</NuxtLink>
      <h1 class="h2">{{ title }}</h1>
      <p class="sec-lead">{{ lead }}</p>
      <slot />
    </div>
    <PhoneDevice v-if="screen" :screen="screen" :alt="title" eager />
  </section>
</template>
