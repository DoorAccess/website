<script setup lang="ts">
import { navLinks } from '~/data/pages'

const route = useRoute()
const scrolled = ref(false)
const open = ref(false)

const isOn = (href: string) => route.path === href || route.path.startsWith(`${href}/`)
const onScroll = () => (scrolled.value = window.scrollY > 8)

// Close the mobile menu after navigating to another page.
watch(() => route.path, () => (open.value = false))

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="nav" :class="{ scrolled, open }">
    <div class="wrap nav-row">
      <NuxtLink class="logo" to="/" aria-label="Lock&amp;Key home">
        <span class="mark" aria-hidden="true" />
        Lock&amp;Key
      </NuxtLink>
      <nav class="nav-links" aria-label="Main">
        <NuxtLink v-for="l in navLinks" :key="l.href" :to="l.href" :class="{ on: isOn(l.href) }">{{ l.label }}</NuxtLink>
      </nav>
      <div class="sp" />
      <NuxtLink class="nav-login" to="/contact">Contact</NuxtLink>
      <NuxtLink class="btn btn-sm btn-dark" to="/contact">Book a demo</NuxtLink>
      <button
        type="button"
        class="menu-btn"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        :aria-label="open ? 'Close menu' : 'Open menu'"
        @click="open = !open"
      >
        <UiIcon :name="open ? 'x' : 'menu'" />
      </button>
    </div>
    <nav id="mobile-menu" class="mobile-menu" aria-label="Mobile">
      <NuxtLink v-for="l in navLinks" :key="l.href" :to="l.href" :class="{ on: isOn(l.href) }" @click="open = false">{{ l.label }}</NuxtLink>
      <NuxtLink to="/contact" :class="{ on: isOn('/contact') }" @click="open = false">Contact</NuxtLink>
    </nav>
  </header>
</template>
