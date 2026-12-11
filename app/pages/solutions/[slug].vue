<script setup lang="ts">
import { getSolution, solutions } from '~/data/pages'

const slug = String(useRoute().params.slug)
const found = getSolution(slug)
if (!found) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const s = found
// The next three industries after this one.
const at = solutions.indexOf(s)
const others = [1, 2, 3].map((n) => solutions[(at + n) % solutions.length]!)

usePageSeo({
  title: s.metaTitle,
  description: s.description,
  crumbs: [
    { name: 'Solutions', path: '/solutions' },
    { name: s.name, path: `/solutions/${s.slug}` },
  ],
})
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'Solutions', href: '/solutions' }, { name: s.name }]"
      :eyebrow="`For ${s.name.toLowerCase()}`"
      :title="s.title"
      :lead="s.intro"
      :screen="s.screen"
      :glow="s.glow"
    >
      <div class="ctas">
        <NuxtLink class="btn btn-dark" to="/contact">Book a demo <UiIcon name="arrow" /></NuxtLink>
        <NuxtLink class="btn btn-line" to="/how-it-works">How it works</NuxtLink>
      </div>
    </PageHero>

    <section class="block block-white" aria-labelledby="pain-h">
      <div class="wrap two-col">
        <div>
          <p class="eyebrow">The problem</p>
          <h2 id="pain-h" class="h2">The way it <b>works today.</b></h2>
          <ul class="ticks bad">
            <li v-for="p in s.pains" :key="p"><UiIcon name="x" :size="18" />{{ p }}</li>
          </ul>
        </div>
        <figure class="scene">
          <span class="scene-tag"><i />A morning with Shakshat</span>
          <blockquote>{{ s.scene }}</blockquote>
        </figure>
      </div>
    </section>

    <section class="block" aria-labelledby="gain-h">
      <div class="wrap">
        <p class="eyebrow">The solution</p>
        <h2 id="gain-h" class="h2">With Shakshat at <b>the door.</b></h2>
        <div class="cards3">
          <div v-for="g in s.gains" :key="g.t" class="card">
            <span class="ic" :class="`tone-${s.tone}`"><UiIcon name="check" /></span>
            <h3>{{ g.t }}</h3>
            <p>{{ g.d }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="block block-white" aria-labelledby="other-h">
      <div class="wrap">
        <p class="eyebrow">Other industries</p>
        <h2 id="other-h" class="h2">Also built <b>for.</b></h2>
        <div class="cards3">
          <NuxtLink v-for="o in others" :key="o.slug" class="card card-link" :to="`/solutions/${o.slug}`">
            <span class="ic" :class="`tone-${o.tone}`"><UiIcon :name="o.icon" /></span>
            <h3>{{ o.name }}</h3>
            <p>{{ o.description }}</p>
            <span class="more">Read more <UiIcon name="arrow" :size="16" /></span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <CallToAction />
  </div>
</template>
