<script setup lang="ts">
const { t, local } = useLanguage()
const { contactEmail } = useRuntimeConfig().public
const title = t('સંપર્ક અને મદદ', 'Contact and support')
const lead = t('એડમિન લૉગ ઇન, કર્મચારી નોંધણી અને રિપોર્ટ માટે મદદ મેળવો.', 'Get help with admin login, employee enrolment and attendance reports.')
usePageSeo(title, lead)
</script>

<template>
  <PageHero :title="title" :lead="lead">
    <ContactForm v-if="contactEmail" :email="contactEmail" />
    <p v-else class="sec-lead">{{ t('સંપર્ક માટેનું ઈમેલ સરનામું ટૂંક સમયમાં અહીં મળશે.', 'The support email address will be listed here when available.') }}</p>
    <div class="ctas">
      <NuxtLink class="btn btn-dark" :to="local('/how-it-works')">{{ t('માર્ગદર્શિકા', 'Setup guide') }}</NuxtLink>
      <NuxtLink class="btn btn-line" :to="local('/faq')">{{ t('પ્રશ્નો', 'FAQs') }}</NuxtLink>
    </div>
  </PageHero>
</template>
