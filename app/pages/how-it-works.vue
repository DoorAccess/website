<script setup lang="ts">
import { hardware, howSteps } from '~/data/pages'

usePageSeo({
  title: 'How it works: face check-in in four steps',
  description:
    'See how Lock&Key works: map your offices, put a tablet at the door, enrol each face once, and watch live attendance and automatic door unlock run on their own.',
  crumbs: [{ name: 'How it works', path: '/how-it-works' }],
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'How it works' }]"
      eyebrow="How it works"
      :title="['From blank account to', 'a door that runs itself.']"
      lead="Four short steps. Most offices finish them in under ten minutes, without a technician and without any wiring for attendance."
      :screen="4"
      glow="#E3EEDA"
    >
      <div class="ctas">
        <NuxtLink class="btn btn-dark" to="/contact">Book a demo <UiIcon name="arrow" /></NuxtLink>
        <a class="btn btn-line" href="#steps">See the steps</a>
      </div>
    </PageHero>

    <section id="steps" class="block block-white" aria-label="The four steps">
      <div class="wrap">
        <article v-for="(s, i) in howSteps" :key="s.n" class="zig" :class="{ flip: i % 2 }">
          <div class="zig-text">
            <div class="num">{{ s.n }} <i /> {{ s.time }}</div>
            <h2 class="step-h">{{ s.title[0] }} <b>{{ s.title[1] }}</b></h2>
            <p>{{ s.body }}</p>
            <ul class="ticks">
              <li v-for="p in s.points" :key="p"><UiIcon name="check" :size="18" />{{ p }}</li>
            </ul>
          </div>
          <MiniPhone :screen="s.screen" :glow="s.glow" />
        </article>
      </div>
    </section>

    <section class="block" aria-labelledby="hw-h">
      <div class="wrap">
        <p class="eyebrow">What you need</p>
        <h2 id="hw-h" class="h2">Less hardware than <b>you'd expect.</b></h2>
        <div class="cards3">
          <div v-for="h in hardware" :key="h.title" class="card">
            <span class="ic tone-powder"><UiIcon :name="h.icon" /></span>
            <h3>{{ h.title }}<em v-if="h.optional">Optional</em></h3>
            <p>{{ h.body }}</p>
          </div>
        </div>
      </div>
    </section>

    <CallToAction />
  </div>
</template>
