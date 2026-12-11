<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'blush' | 'lemon' }>(), { tone: 'blush' })
</script>

<template>
  <svg viewBox="0 0 120 140" class="face-art" aria-hidden="true">
    <ellipse cx="60" cy="58" rx="27" ry="32" :fill="tone === 'blush' ? '#E9C2B4' : '#E7CFA6'" />
    <path d="M33 52c0-22 12-34 28-34s27 12 27 32c-6-9-17-15-28-15-11 0-20 7-27 17Z" fill="#3B3431" />
    <path d="M14 140c2-27 20-40 46-40s44 13 46 40Z" :fill="tone === 'blush' ? '#CFE0EA' : '#D5E5C9'" />
    <circle cx="50" cy="60" r="2.2" fill="#3B3431" />
    <circle cx="70" cy="60" r="2.2" fill="#3B3431" />
    <path d="M53 74c4 3 10 3 14 0" stroke="#3B3431" stroke-width="2" fill="none" stroke-linecap="round" />
  </svg>
</template>
