<script setup lang="ts">
defineProps<{ items: { name: string; href?: string }[] }>()
</script>

<template>
  <nav class="crumbs" aria-label="Breadcrumb">
    <ol>
      <li><NuxtLink to="/">Home</NuxtLink></li>
      <li v-for="it in items" :key="it.name">
        <NuxtLink v-if="it.href" :to="it.href">{{ it.name }}</NuxtLink>
        <span v-else aria-current="page">{{ it.name }}</span>
      </li>
    </ol>
  </nav>
</template>
