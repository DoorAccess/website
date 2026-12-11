<script setup lang="ts">
import { navLinks, solutions } from '~/data/pages'
</script>

<template>
  <footer class="footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <NuxtLink class="logo" to="/"><span class="mark" aria-hidden="true" />Lock&amp;Key</NuxtLink>
        <p>Face check-in, automatic door unlock and live attendance for offices, from one tablet at the door.</p>
      </div>
      <nav class="footer-col" aria-label="Product">
        <h3>Product</h3>
        <NuxtLink v-for="l in navLinks" :key="l.href" :to="l.href">{{ l.label }}</NuxtLink>
      </nav>
      <nav class="footer-col" aria-label="Solutions">
        <h3>Solutions</h3>
        <NuxtLink v-for="s in solutions" :key="s.slug" :to="`/solutions/${s.slug}`">{{ s.name }}</NuxtLink>
      </nav>
      <nav class="footer-col" aria-label="Company">
        <h3>Company</h3>
        <NuxtLink to="/contact">Contact</NuxtLink>
        <NuxtLink to="/contact">Book a demo</NuxtLink>
      </nav>
    </div>
    <div class="wrap footer-base">
      <span>© 2026 Lock&amp;Key</span>
      <span>Made for teams who walk through a door to work.</span>
    </div>
  </footer>
</template>
