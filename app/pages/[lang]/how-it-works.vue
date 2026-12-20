<script setup lang="ts">
const { t, local } = useLanguage()
const title = t('હાજરી નોંધવાની શરૂઆત કરો', 'Set up attendance on Android')
const lead = t('પહેલાં એડમિન તરીકે સંસ્થા અને કર્મચારીઓની વિગતો ઉમેરો. પછી પ્રવેશદ્વાર પરના ફોનમાં ડિવાઇસ તરીકે લૉગ ઇન કરો.', 'Start as an admin to set up your workplace and employees. Then sign in as a device on the phone at your entrance.')
usePageSeo(title, lead)
</script>

<template>
  <div>
    <PageHero :title="title" :lead="lead">
      <div class="ctas"><DownloadLink class="btn-dark" /><NuxtLink :to="local('/faq')" class="btn btn-line">{{ t('પ્રશ્નો', 'FAQs') }}</NuxtLink></div>
    </PageHero>
    <AppTour class="block-white" />
    <section class="wrap block faq-grid">
      <h2 class="h2">{{ t('ડિવાઇસનો પાસવર્ડ સાચવો', 'Save your device password') }}</h2>
      <div>
        <p class="sec-lead">{{ t('એડમિન અને ડિવાઇસ માટે અલગ લૉગ ઇન છે. સેટઅપ વખતે ડિવાઇસનું નામ અને પાસવર્ડ સુરક્ષિત રીતે સાચવો. ભૂલી જાઓ તો એડમિન સેટિંગ્સમાં યોગ્ય સ્થળ અને દરવાજો પસંદ કરીને ડિવાઇસનો પાસવર્ડ બદલો.', 'Admin and device sign-ins are separate. Securely save the device identifier and password during setup. If you forget the password, find the correct office and door in admin settings and reset the device password.') }}</p>
        <NuxtLink class="text-link" :to="local('/features')">{{ t('બધી સુવિધાઓ', 'Explore features') }} <UiIcon name="arrow" /></NuxtLink>
      </div>
    </section>
    <CallToAction />
  </div>
</template>
