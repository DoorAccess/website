<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => props.error.statusCode === 404)

useSeoMeta({ title: () => (missing.value ? 'Page not found | Shakshat' : 'Something went wrong | Shakshat'), robots: 'noindex' })
</script>

<template>
  <NuxtLayout>
    <section class="page-hero no-phone nf">
      <div class="wrap">
        <p class="eyebrow">{{ error.statusCode }}</p>
        <h1 class="page-h">This door <b>doesn't open.</b></h1>
        <p class="page-lead">
          {{ missing ? "The page you were looking for isn't here. Try one of these instead." : 'Something went wrong on our side. Try one of these instead.' }}
        </p>
        <div class="ctas">
          <NuxtLink class="btn btn-dark" to="/">Go home <UiIcon name="arrow" /></NuxtLink>
          <NuxtLink class="btn btn-line" to="/how-it-works">How it works</NuxtLink>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
