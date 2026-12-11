<script setup lang="ts">
/* A small 3D phone that sits inside page content. */
defineProps<{ screen: number; glow?: string }>()
</script>

<template>
  <div class="mini-phone" aria-hidden="true">
    <PhoneDevice :screen="screen" :glow="glow" />
  </div>
</template>
