<script setup lang="ts">
/* No backend yet: the form builds an email and opens the visitor's mail app. */
const props = defineProps<{ email: string }>()
const sent = ref(false)
const form = reactive({ name: '', company: '', email: '', phone: '', offices: '1', message: '' })

function onSubmit() {
  const body = [
    `Name: ${form.name.trim()}`,
    `Company: ${form.company.trim()}`,
    `Email: ${form.email.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Offices: ${form.offices}`,
    '',
    form.message.trim(),
  ].join('\n')
  const subject = `Lock&Key demo: ${form.company.trim() || form.name.trim()}`
  window.location.href = `mailto:${props.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  sent.value = true
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <div class="form-row">
      <label>
        <span>Your name</span>
        <input v-model="form.name" name="name" required autocomplete="name">
      </label>
      <label>
        <span>Company</span>
        <input v-model="form.company" name="company" required autocomplete="organization">
      </label>
    </div>
    <div class="form-row">
      <label>
        <span>Work email</span>
        <input v-model="form.email" name="email" type="email" required autocomplete="email">
      </label>
      <label>
        <span>Phone <em>optional</em></span>
        <input v-model="form.phone" name="phone" type="tel" autocomplete="tel">
      </label>
    </div>
    <label>
      <span>How many offices?</span>
      <select v-model="form.offices" name="offices">
        <option value="1">1</option>
        <option value="2-5">2 to 5</option>
        <option value="6-20">6 to 20</option>
        <option value="20+">More than 20</option>
      </select>
    </label>
    <label>
      <span>Anything we should know? <em>optional</em></span>
      <textarea v-model="form.message" name="message" rows="4" placeholder="Number of doors, team size, when you'd like to start..." />
    </label>
    <button class="btn btn-dark" type="submit">Book a demo <UiIcon name="arrow" /></button>
    <p class="form-note" role="status">
      {{ sent ? 'Your email app should open with your details filled in. Just press send.' : 'Submitting opens your email app with these details filled in.' }}
    </p>
  </form>
</template>
