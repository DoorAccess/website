<script setup lang="ts">
import legal from '~/data/legal.json'

const props = defineProps<{ slug: keyof typeof legal.en }>()
const { lang, t } = useLanguage()
const { contactEmail } = useRuntimeConfig().public
const doc = legal[lang.value][props.slug]
const deletion = props.slug === 'delete-account'
const subject = t('સાક્ષાત ખાતું અથવા ડેટા દૂર કરવાની વિનંતી', 'Sakshat account or data deletion request')
const body = t('મારી સંસ્થા અને દૂર કરવા માટેના ખાતા અથવા ડેટાની વિગતો નીચે છે.', 'Please remove the account or data specified below for my organisation.')
const mail = 'mailto:' + contactEmail + (deletion ? '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body + '\n\n') : '')
usePageSeo(doc.title, doc.lead)
</script>

<template>
  <PageHero :title="doc.title" :lead="doc.lead">
    <article class="policy">
      <section v-for="section in doc.sections" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p>{{ section.body }}</p>
      </section>
      <aside>
        <h2>{{ t('મુસદ્દો · સંપર્ક', 'Draft · Contact') }}</h2>
        <template v-if="contactEmail">
          <p>{{ contactEmail }}</p>
          <a class="btn btn-dark" :href="mail">{{ deletion ? t('ડિલીટ કરવા ઈમેલ લખો', 'Draft deletion request') : t('ઈમેલ લખો', 'Email support') }}</a>
          <p>{{ t('તમારી ઈમેલ એપમાં સંદેશ તપાસીને મોકલો.', 'Review and send the message in your email app.') }}</p>
        </template>
        <p v-else>{{ t('મદદ માટેનું ઈમેલ સરનામું હજી ઉપલબ્ધ નથી. હાલ આ પેજ પરથી વિનંતી મોકલી શકાતી નથી.', 'The support email is pending. Requests cannot be sent from this page yet.') }}</p>
      </aside>
    </article>
  </PageHero>
</template>

<style scoped>
.policy { max-width: 700px; overflow-wrap: anywhere; }
.policy section, .policy aside { margin-top: 32px; }
.policy aside { background: white; border: 1px solid #e7e3de; border-radius: 20px; padding: 24px; }
.policy h2 { font-size: 21px; line-height: 1.5; }
.policy p { margin-top: 8px; line-height: 1.8; color: #47494d; }
.policy a { margin-top: 16px; }
</style>
