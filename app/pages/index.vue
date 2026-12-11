<script setup lang="ts">
import type { IconName } from '~/data/icons'
import { faqs } from '~/data/content'
import { site } from '~/data/site'

useHead({ title: site.title, titleTemplate: null })
useSocial(site.title, site.description)
useSchemaOrg([
  defineSoftwareApp({
    name: site.name,
    description: site.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android',
    featureList: [
      'Face recognition check-in at the door',
      'Automatic door unlock with an electric lock',
      'Live headcount for every office',
      'Multi-branch organisation, office, door and device management',
    ],
  }),
])

const explore: { href: string; icon: IconName; tone: string; t: string; d: string }[] = [
  { href: '/how-it-works', icon: 'scan', tone: 'pista', t: 'How it works', d: 'Four steps from a blank account to a door that runs itself.' },
  { href: '/features', icon: 'sliders', tone: 'powder', t: 'Features', d: 'Attendance, door access, live dashboard and multi-branch admin.' },
  { href: '/solutions', icon: 'building', tone: 'lemon', t: 'Solutions', d: 'How eight kinds of workplaces use Shakshat.' },
  { href: '/compare', icon: 'shield', tone: 'blush', t: 'Why switch', d: 'What registers and keys really cost you, side by side.' },
]
</script>

<template>
  <div>
    <ScrollStory />

    <UseCases />

    <AppTour />

    <section class="block block-white" aria-labelledby="explore-h">
      <div class="wrap">
        <p class="eyebrow">Explore</p>
        <h2 id="explore-h" class="h2">Everything about <b>Shakshat.</b></h2>
        <div class="explore">
          <NuxtLink v-for="e in explore" :key="e.href" :to="e.href" class="ex-card">
            <span class="ic" :class="`tone-${e.tone}`"><UiIcon :name="e.icon" /></span>
            <h3>{{ e.t }}</h3>
            <p>{{ e.d }}</p>
            <span class="ex-go" aria-hidden="true"><UiIcon name="arrow" :size="18" /></span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section id="compare" class="block" aria-labelledby="compare-h">
      <div class="wrap">
        <p class="eyebrow">Why switch</p>
        <h2 id="compare-h" class="h2">The old way costs more <b>than you think.</b></h2>
        <CompareTable :limit="4" />
        <NuxtLink class="text-link" to="/compare">See the full comparison <UiIcon name="arrow" :size="16" /></NuxtLink>
      </div>
    </section>

    <section id="faq" class="block" aria-labelledby="faq-h">
      <div class="wrap faq-grid">
        <div>
          <p class="eyebrow">Questions</p>
          <h2 id="faq-h" class="h2">Good to <b>know.</b></h2>
          <NuxtLink class="text-link" to="/faq">All questions <UiIcon name="arrow" :size="16" /></NuxtLink>
        </div>
        <FaqList :items="faqs.slice(0, 4)" />
      </div>
    </section>

    <CallToAction />
  </div>
</template>
