<script setup lang="ts">
import { legal, type LegalSlug } from '~/data/legal'
import { legalFacts } from '~/data/legal-facts'
import { site } from '~/data/site'

const props = defineProps<{ slug: LegalSlug }>()
const { lang, t } = useLanguage()
const { contactEmail } = useRuntimeConfig().public
const doc = legal[lang.value][props.slug]
const deletion = props.slug === 'delete-account'

// Replace {tokens} with the facts; anything not set yet is shown plainly as unconfirmed.
const missing = t('[નક્કી કરવાનું બાકી]', '[to be confirmed]')
const values: Record<string, string | number | null> = { ...legalFacts, app: site.name, email: contactEmail || null }
const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? missing))

const updated = new Date(legalFacts.updated + 'T00:00:00').toLocaleDateString(lang.value === 'gu' ? 'gu-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
const subject = t(site.name + ' ખાતું અથવા ડેટા ડિલીટ કરવાની વિનંતી', site.name + ' account or data deletion request')
const body = t(
  'સંસ્થાનું નામ:\nડિલીટ કરવાનું: (માત્ર એડમિન ખાતું / આખી સંસ્થા અને તેનો બધો ડેટા / એક કર્મચારીનો ડેટા)\n',
  'Organisation name:\nWhat to delete: (admin account only / whole organisation and all its data / one employee\'s data)\n',
)
const mail = 'mailto:' + contactEmail + (deletion ? '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) : '')
usePageSeo(doc.title, fill(doc.lead))
</script>

<template>
  <PageHero :title="doc.title" :lead="fill(doc.lead)">
    <article class="policy">
      <p class="updated">{{ t('છેલ્લો સુધારો', 'Last updated') }}: {{ updated }}</p>
      <section v-for="section in doc.sections" :key="section.heading">
        <h2>{{ fill(section.heading) }}</h2>
        <p v-if="section.body">{{ fill(section.body) }}</p>
        <ul v-if="section.items">
          <li v-for="item in section.items" :key="item">{{ fill(item) }}</li>
        </ul>
      </section>
      <aside>
        <h2>{{ t('સંપર્ક', 'Contact') }}</h2>
        <template v-if="contactEmail">
          <p>{{ contactEmail }}</p>
          <a class="btn btn-dark" :href="mail">{{ deletion ? t('ડિલીટ કરવા ઈમેલ લખો', 'Email a deletion request') : t('ઈમેલ લખો', 'Email us') }}</a>
        </template>
        <p v-else>{{ missing }}</p>
      </aside>
    </article>
  </PageHero>
</template>

<style scoped>
.policy { max-width: 700px; overflow-wrap: anywhere; }
.policy .updated { margin-top: 16px; font-size: 14px; color: #6f727a; }
.policy section, .policy aside { margin-top: 32px; }
.policy aside { background: white; border: 1px solid #e7e3de; border-radius: 20px; padding: 24px; }
.policy h2 { font-size: 21px; line-height: 1.5; }
.policy p { margin-top: 8px; line-height: 1.8; color: #47494d; }
.policy ul { margin-top: 8px; padding-left: 22px; line-height: 1.8; color: #47494d; }
.policy li + li { margin-top: 6px; }
.policy a { margin-top: 16px; }
</style>
