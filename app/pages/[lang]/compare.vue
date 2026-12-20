<script setup lang="ts">
const { t, local } = useLanguage()
const title = t('હાજરી રજિસ્ટર અને Shakshat', 'Paper attendance register vs Shakshat')
const lead = t('નાની ટીમથી શરૂઆત કરો. એક અઠવાડિયા માટે રજિસ્ટર અને એપની નોંધ સરખાવો. પછી પહેલો રિપોર્ટ ચકાસીને બાકીની ટીમ ઉમેરો.', 'Start with a small team. Compare the app with your register for a week, check your first export and then add the rest of your team.')
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead">
      <CompareTable />
      <NuxtLink :to="local('/how-it-works')" class="text-link">{{ t('સેટઅપની રીત જુઓ', 'See the setup guide') }} <UiIcon name="arrow" /></NuxtLink>
    </PageHero>
    <CallToAction />
  </div>
</template>
