<script setup lang="ts">
import { featureGroups } from '~/data/pages'

usePageSeo({
  title: 'Features: face attendance, door unlock and live headcount',
  description:
    'Lock&Key features: face check-in with liveness, automatic door unlock, live headcount for every office and multi-branch admin, all from one tablet at the door.',
  crumbs: [{ name: 'Features', path: '/features' }],
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'Features' }]"
      eyebrow="Features"
      :title="['Everything one door', 'can do for you.']"
      lead="Attendance, door access and a live view of who's in, from a tablet at the door and an app in your pocket."
      :screen="0"
      glow="#F3E6DF"
    >
      <nav class="chips" aria-label="Feature groups">
        <a v-for="g in featureGroups" :key="g.key" :href="`#${g.key}`" class="chip" :class="`tone-${g.tone}`"><UiIcon :name="g.icon" :size="16" />{{ g.title }}</a>
      </nav>
    </PageHero>

    <section v-for="(g, i) in featureGroups" :id="g.key" :key="g.key" class="block feat" :class="{ 'block-white': i % 2 === 0 }" :aria-labelledby="`${g.key}-h`">
      <div class="wrap feat-grid">
        <div class="feat-head">
          <span class="ic" :class="`tone-${g.tone}`"><UiIcon :name="g.icon" /></span>
          <h2 :id="`${g.key}-h`" class="h2">{{ g.title }}</h2>
          <p>{{ g.lead }}</p>
        </div>
        <div class="feat-items">
          <div v-for="it in g.items" :key="it.t" class="feat-item">
            <h3><UiIcon name="check" :size="18" />{{ it.t }}</h3>
            <p>{{ it.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block block-white" aria-labelledby="next-h">
      <div class="wrap split-cta">
        <h2 id="next-h" class="h2">See it in the <b>right order.</b></h2>
        <NuxtLink class="btn btn-line" to="/how-it-works">How it works <UiIcon name="arrow" /></NuxtLink>
      </div>
    </section>

    <CallToAction />
  </div>
</template>
