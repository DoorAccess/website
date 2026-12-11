<script setup lang="ts">
import { solutions } from '~/data/pages'

usePageSeo({
  title: 'Face attendance and door access solutions by industry',
  description: 'Face check-in and door access for offices, co-working, clinics, retail, factories, schools, hotels and gyms. See how each kind of team uses Shakshat.',
  crumbs: [{ name: 'Solutions', path: '/solutions' }],
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'Solutions' }]"
      eyebrow="Solutions"
      :title="['Any place where people', 'walk through a door to work.']"
      lead="Different businesses, same morning mess. Here is how Shakshat fits the way each of them works."
    />
    <section class="block block-white" aria-label="Solutions by industry">
      <div class="wrap sol-grid">
        <NuxtLink v-for="s in solutions" :key="s.slug" :to="`/solutions/${s.slug}`" class="sol-card">
          <span class="ic" :class="`tone-${s.tone}`"><UiIcon :name="s.icon" /></span>
          <h2>{{ s.name }}</h2>
          <p>{{ s.intro }}</p>
          <ul>
            <li v-for="g in s.gains" :key="g.t"><UiIcon name="check" :size="16" />{{ g.t }}</li>
          </ul>
          <span class="more">Read more <UiIcon name="arrow" :size="16" /></span>
        </NuxtLink>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
