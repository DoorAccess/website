<script setup lang="ts">
import legal from "~/data/legal.json"
const { t, local, lang } = useLanguage()
</script>

<template>
  <footer class="footer wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <NuxtLink class="logo" :to="local()"><span class="mark" />Shakshat</NuxtLink>
        <p>{{ t('ફેક્ટરી, વર્કશોપ અને નાના વ્યવસાય માટે હાજરીની એપ.', 'Attendance for factories, workshops and small businesses.') }}</p>
      </div>
      <div class="footer-col">
        <h3>{{ t('એપ', 'Product') }}</h3>
        <NuxtLink :to="local('/features')">{{ t('સુવિધાઓ', 'Features') }}</NuxtLink>
        <NuxtLink :to="local('/compare')">{{ t('રજિસ્ટર સાથે સરખામણી', 'Compare with paper') }}</NuxtLink>
        <NuxtLink :to="local('/download')">{{ t('ડાઉનલોડ', 'Download') }}</NuxtLink>
      </div>
      <div class="footer-col">
        <h3>{{ t('ઉદ્યોગો', 'Industries') }}</h3>
        <NuxtLink :to="local('/solutions/factories')">{{ t('ફેક્ટરી', 'Factories') }}</NuxtLink>
        <NuxtLink :to="local('/solutions/textiles')">{{ t('કાપડ ઉદ્યોગ', 'Textile units') }}</NuxtLink>
        <NuxtLink :to="local('/solutions')">{{ t('બધા ઉદ્યોગો', 'All industries') }}</NuxtLink>
      </div>
      <div class="footer-col">
        <h3>{{ t('મદદ', 'Help') }}</h3>
        <NuxtLink :to="local('/how-it-works')">{{ t('માર્ગદર્શિકા', 'Setup guide') }}</NuxtLink>
        <NuxtLink :to="local('/faq')">{{ t('વારંવાર પૂછાતા પ્રશ્નો', 'FAQs') }}</NuxtLink>
        <NuxtLink :to="local('/contact')">{{ t('સંપર્ક', 'Contact') }}</NuxtLink>
      </div>
    </div>
    <nav class="legal-links" :aria-label="t('નીતિઓ', 'Policies')">
      <NuxtLink v-for="(doc, slug) in legal[lang]" :key="slug" :to="local('/' + slug)">{{ doc.title }}</NuxtLink>
    </nav>
    <div class="footer-base"><span>© {{ new Date().getFullYear() }} Shakshat</span><span>{{ t('સ્ક્રીન પર નમૂનાની માહિતી બતાવી છે.', 'App screens show sample data.') }}</span></div>
  </footer>
</template>

<style scoped>
.legal-links { display: flex; flex-wrap: wrap; gap: 0 24px; margin-top: 24px; font-size: 14px; }
.legal-links a { padding: 12px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
