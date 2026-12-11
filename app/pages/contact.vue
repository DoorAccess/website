<script setup lang="ts">
import { site } from '~/data/site'

usePageSeo({
  title: 'Book a demo',
  description: "Book a Lock&Key demo. Tell us about your offices and doors and we'll help you set up face check-in and live attendance in under ten minutes.",
  crumbs: [{ name: 'Book a demo', path: '/contact' }],
})

const next = [
  { t: 'We get back to you', d: 'To find a time for a short call that suits you.' },
  { t: 'A short walkthrough', d: 'We show the app and the door tablet, and plan your doors with you.' },
  { t: "You're live the same day", d: 'Set up your first office in under ten minutes.' },
]
</script>

<template>
  <section class="page-hero contact">
    <div class="wrap contact-grid">
      <div class="page-hero-text">
        <PageCrumbs :items="[{ name: 'Book a demo' }]" />
        <p class="eyebrow">Contact</p>
        <h1 class="page-h">Let's give your door <b>a little brain.</b></h1>
        <p class="page-lead">Tell us a little about your offices. We'll show you Lock&amp;Key and help you plan your doors.</p>
        <ol class="next-steps">
          <li v-for="(n, i) in next" :key="n.t">
            <span>{{ i + 1 }}</span>
            <div><b>{{ n.t }}</b><p>{{ n.d }}</p></div>
          </li>
        </ol>
        <a class="mail-link" :href="`mailto:${site.email}`"><UiIcon name="arrow" :size="16" />Or email us at {{ site.email }}</a>
      </div>
      <div class="form-card">
        <h2>Book a demo</h2>
        <ContactForm :email="site.email" />
      </div>
    </div>
  </section>
</template>
