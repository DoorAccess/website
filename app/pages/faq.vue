<script setup lang="ts">
import { faqs, type Faq } from '~/data/content'

usePageSeo({
  title: 'FAQ: hardware, setup, face check-in and privacy',
  description: 'Answers about Shakshat: hardware, setup time, face check-in and liveness, electric locks, multiple offices and how face data is stored.',
  crumbs: [{ name: 'FAQ', path: '/faq' }],
})
useSchemaOrg([
  defineWebPage({ '@type': 'FAQPage' }),
  ...faqs.map((f) => defineQuestion({ name: f.q, acceptedAnswer: f.a })),
])

const groups: Faq['group'][] = ['Getting started', 'Face check-in', 'Doors and devices', 'Data and privacy']
const slug = (g: string) => g.toLowerCase().replace(/[^a-z]+/g, '-')
</script>

<template>
  <div>
    <PageHero
      :crumbs="[{ name: 'FAQ' }]"
      eyebrow="Questions"
      :title="['Good to', 'know.']"
      lead="Everything people usually ask before they put a tablet at the door. Can't find yours? Ask us."
    >
      <nav class="chips" aria-label="Question topics">
        <a v-for="g in groups" :key="g" :href="`#${slug(g)}`" class="chip">{{ g }}</a>
      </nav>
    </PageHero>

    <section class="block block-white" aria-label="Questions and answers">
      <div class="wrap">
        <div v-for="g in groups" :id="slug(g)" :key="g" class="faq-grid faq-group">
          <h2 class="faq-g">{{ g }}</h2>
          <FaqList :items="faqs.filter((f) => f.group === g)" />
        </div>
        <div class="ask">
          <p>Still have a question?</p>
          <NuxtLink class="btn btn-dark" to="/contact">Ask us <UiIcon name="arrow" /></NuxtLink>
        </div>
      </div>
    </section>

    <CallToAction />
  </div>
</template>
