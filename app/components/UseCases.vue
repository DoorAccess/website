<script setup lang="ts">
import type { IconName } from '~/data/icons'
import { useCases } from '~/data/content'

const icons: Record<string, IconName> = { offices: 'desk', coworking: 'users', clinics: 'heart', retail: 'store' }
</script>

<template>
  <section id="for" class="block" aria-labelledby="for-h">
    <div class="wrap">
      <p class="eyebrow">Who it's for</p>
      <h2 id="for-h" class="h2">Any place where people <b>walk through a door</b> to work.</h2>
      <div class="grid4">
        <NuxtLink v-for="u in useCases" :key="u.key" class="use" :to="`/solutions/${u.key}`">
          <div class="ic" :class="`tone-${u.tone}`"><UiIcon :name="icons[u.key] ?? 'desk'" /></div>
          <h3>{{ u.title }}</h3>
          <p>{{ u.body }}</p>
          <div class="pain">{{ u.ends }}</div>
          <span class="more">Learn more <UiIcon name="arrow" :size="16" /></span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
