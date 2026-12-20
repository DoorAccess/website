<script setup lang="ts">
const { t, local } = useLanguage()
usePageSeo(
  t('ફેક્ટરી માટે મફત હાજરી એપ', 'Free face attendance app for factories'),
  t('ગુજરાતીમાં ફેસ સ્કેનથી હાજરી નોંધો, ફેક્ટરીમાં કોણ હાજર છે તે જુઓ અને પગાર માટે માસિક એક્સેલ રિપોર્ટ મેળવો.', 'Replace paper attendance registers with Android face check-in, synced headcounts and Excel reports for payday in Gujarati and English.'),
)
useSchemaOrg([defineSoftwareApp({
  name: 'Shakshat', applicationCategory: 'BusinessApplication', operatingSystem: 'Android',
  inLanguage: ['gu-IN', 'en-IN'], featureList: [t('ફેસ સ્કેન', 'Face check-in'), t('હાજરી રિપોર્ટ', 'Attendance reports')],
})])
</script>

<template>
  <div>
    <ScrollStory />
    <AppTour />
    <section id="compare" class="block block-white">
      <div class="wrap">
        <p class="eyebrow">{{ t('સરખામણી', 'Compare') }}</p>
        <h2 class="h2">{{ t('રજિસ્ટરથી', 'From paper') }} <b>{{ t('મોબાઇલ સુધી.', 'to your phone.') }}</b></h2>
        <CompareTable />
        <NuxtLink class="text-link" :to="local('/compare')">{{ t('શરૂઆત કરવાની રીત', 'How to switch') }} <UiIcon name="arrow" /></NuxtLink>
      </div>
    </section>
    <section id="faq" class="block wrap faq-grid">
      <div>
        <h2 class="h2">{{ t('વારંવાર પૂછાતા પ્રશ્નો', 'Common questions') }}</h2>
        <NuxtLink class="text-link" :to="local('/faq')">{{ t('બધા પ્રશ્નો', 'All questions') }} <UiIcon name="arrow" /></NuxtLink>
      </div>
      <FaqList :limit="4" />
    </section>
    <CallToAction />
  </div>
</template>
