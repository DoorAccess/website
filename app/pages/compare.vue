<script setup lang="ts">
import { oldWayCosts, switchSteps } from '~/data/pages'

usePageSeo({
  title: 'Registers and keys vs face check-in',
  description: 'Paper registers and office keys compared with Shakshat face check-in: proxy attendance, lost keys, admin time and live headcount, side by side.',
  crumbs: [{ name: 'Why switch', path: '/compare' }],
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'Why switch' }]"
      eyebrow="Why switch"
      :title="['The old way costs more', 'than you think.']"
      lead="Registers and keys feel free because you already have them. Here is what they quietly cost, and what changes with a face at the door."
    />

    <section class="block block-white" aria-labelledby="table-h">
      <div class="wrap">
        <h2 id="table-h" class="sr-only">Side-by-side comparison</h2>
        <CompareTable />
      </div>
    </section>

    <section class="block" aria-labelledby="cost-h">
      <div class="wrap">
        <p class="eyebrow">Hidden costs</p>
        <h2 id="cost-h" class="h2">Where the money <b>really goes.</b></h2>
        <div class="cards3">
          <div v-for="c in oldWayCosts" :key="c.t" class="card">
            <span class="ic tone-blush"><UiIcon :name="c.icon" /></span>
            <h3>{{ c.t }}</h3>
            <p>{{ c.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block block-white" aria-labelledby="switch-h">
      <div class="wrap">
        <p class="eyebrow">Switching</p>
        <h2 id="switch-h" class="h2">Switch in <b>one morning.</b></h2>
        <ol class="switch">
          <li v-for="(s, i) in switchSteps" :key="s.t">
            <span class="switch-n">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ s.t }}</h3>
            <p>{{ s.d }}</p>
          </li>
        </ol>
        <NuxtLink class="text-link" to="/how-it-works">See every step <UiIcon name="arrow" :size="16" /></NuxtLink>
      </div>
    </section>

    <CallToAction />
  </div>
</template>
