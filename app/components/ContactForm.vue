<script setup lang="ts">
const { t } = useLanguage()
const props = defineProps<{ email: string }>()
const form = reactive({ name: '', company: '', email: '', phone: '', message: '' })
function onSubmit() {
  const body = [form.name, form.company, form.email, form.phone, '', form.message].join('\n')
  const subject = 'Shakshat — ' + form.company.trim()
  window.location.href = 'mailto:' + props.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
</script>

<template>
  <form class="form form-card below" @submit.prevent="onSubmit">
    <div class="form-row">
      <label>{{ t('નામ', 'Name') }}<input v-model="form.name" required autocomplete="name"></label>
      <label>{{ t('સંસ્થા', 'Business') }}<input v-model="form.company" required autocomplete="organization"></label>
      <label>{{ t('ઈમેલ', 'Email') }}<input v-model="form.email" type="email" required autocomplete="email"></label>
      <label>{{ t('ફોન (વૈકલ્પિક)', 'Phone (optional)') }}<input v-model="form.phone" type="tel" autocomplete="tel"></label>
    </div>
    <label>{{ t('તમારો પ્રશ્ન', 'Your question') }}<textarea v-model="form.message" required rows="4" /></label>
    <button class="btn btn-dark" type="submit">{{ t('ઈમેલ એપ ખોલો', 'Open email app') }}</button>
    <p class="form-note">{{ t('ઈમેલ એપમાંથી સંદેશ મોકલો.', 'Review and send from your email app.') }} {{ email }}</p>
  </form>
</template>
