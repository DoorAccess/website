<script setup lang="ts">
defineProps<{ inCount: number; out: number }>()
</script>

<template>
  <div class="dashes">
    <i v-for="i in 10" :key="i" :class="i <= inCount ? 'in' : i <= inCount + out ? 'out' : undefined" />
  </div>
</template>
