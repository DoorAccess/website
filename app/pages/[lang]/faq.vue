<script setup lang="ts">
const { t } = useLanguage()
const title = t('વારંવાર પૂછાતા પ્રશ્નો', 'Frequently asked questions')
const lead = t('મફત ઉપયોગ, ફેસ સ્કેન, ઇન્ટરનેટ અને પગાર માટેના રિપોર્ટ વિશે જાણો.', 'Answers about free access, scanning, connectivity and reports for payday.')
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead"><FaqList class="below" /></PageHero>
    <CallToAction />
  </div>
</template>
