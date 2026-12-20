<script setup lang="ts">
const { t } = useLanguage()
const title = t('તમારા ઉદ્યોગ માટે હાજરી એપ', 'Attendance by industry')
const lead = t('તમારા કામના સ્થળે હાજરી કેવી રીતે રાખી શકાય તે ઉદાહરણથી સમજો.', 'Choose your workplace to see an example of daily attendance and reporting.')
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead"><UseCases /></PageHero>
    <CallToAction />
  </div>
</template>
