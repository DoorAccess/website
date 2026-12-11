<script setup lang="ts">
defineProps<{ index: number; active: boolean }>()
</script>

<template>
  <ScreensHome v-if="index === 0" :active="active" />
  <ScreensProblem v-else-if="index === 1" />
  <ScreensSetup v-else-if="index === 2" />
  <ScreensEnrol v-else-if="index === 3" :active="active" />
  <ScreensCheckIn v-else-if="index === 4" :active="active" />
  <ScreensLive v-else :active="active" />
</template>
