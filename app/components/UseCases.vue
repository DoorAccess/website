<script setup lang="ts">
import { industries } from '~/data/pages'

defineProps<{ limit?: number }>()
const { t, local } = useLanguage()
const items = industries(t)
</script>

<template>
  <div class="cards3">
    <NuxtLink v-for="(item, i) in items.slice(0, limit)" :key="item.slug" :to="local('/solutions/' + item.slug)" class="card card-link">
      <span class="ic" :class="['tone-pista', 'tone-powder', 'tone-lemon', 'tone-blush'][i % 4]"><UiIcon :name="item.icon" /></span>
      <h3>{{ item.name }} <UiIcon name="arrow" :size="16" /></h3>
      <p>{{ item.intro }}</p>
    </NuxtLink>
  </div>
</template>
