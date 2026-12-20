<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const en = useRoute().path.startsWith('/en')
useSeoMeta({ robots: 'noindex', title: en ? 'Page unavailable' : 'પાનું ઉપલબ્ધ નથી' })
</script>

<template>
  <main class="wrap inner">
    <p class="eyebrow">Shakshat · {{ error.statusCode }}</p>
    <h1 class="h2">{{ en ? 'This page is unavailable.' : 'આ પાનું ઉપલબ્ધ નથી.' }}</h1>
    <a class="text-link" :href="en ? '/en' : '/gu'">{{ en ? 'Return home' : 'હોમ પર પાછા જાઓ' }}</a>
  </main>
</template>
