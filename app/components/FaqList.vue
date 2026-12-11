<script setup lang="ts">
import type { Faq } from '~/data/content'

defineProps<{ items: Faq[] }>()
</script>

<template>
  <div class="faq">
    <details v-for="(f, i) in items" :key="f.q" :open="i === 0">
      <summary>{{ f.q }}</summary>
      <p>{{ f.a }}</p>
    </details>
  </div>
</template>
