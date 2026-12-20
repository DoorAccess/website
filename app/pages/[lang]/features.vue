<script setup lang="ts">
import { story } from '~/data/content'
const { t, local } = useLanguage()
const title = t('રોજની હાજરીથી માસિક રિપોર્ટ સુધી', 'Daily attendance and monthly reports')
const lead = t('કર્મચારી ઉમેરો, ફેસ સ્કેનથી હાજરી નોંધો અને જૂના રેકોર્ડ જુઓ.', 'Manage employees, record face check-ins and review past attendance in Gujarati or English.')
const features = story(t).slice(1)
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead">
      <div class="ctas"><DownloadLink class="btn-dark" /><NuxtLink class="btn btn-line" :to="local('/how-it-works')">{{ t('માર્ગદર્શિકા', 'Setup guide') }}</NuxtLink></div>
    </PageHero>
    <section v-for="(item, i) in features" :key="item.screen" class="feature" :class="{ 'block-white': i % 2 === 0 }">
      <div class="wrap illustrated">
        <div>
          <p class="eyebrow">{{ item.label }}</p>
          <h2 class="h2">{{ item.title }} <b>{{ item.bold }}</b></h2>
          <p class="sec-lead">{{ item.body }}</p>
        </div>
        <PhoneDevice :screen="item.screen" :alt="item.label" />
      </div>
    </section>
    <CallToAction />
  </div>
</template>
