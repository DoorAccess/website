<script setup lang="ts">
import { questions } from '~/data/content'

defineProps<{ limit?: number }>()
const { t } = useLanguage()
const items = questions(t)
</script>

<template>
  <div class="faq">
    <details v-for="([question, answer], i) in items.slice(0, limit)" :key="question" :open="i === 0">
      <summary>{{ question }}</summary>
      <p>{{ answer }}</p>
    </details>
  </div>
</template>
