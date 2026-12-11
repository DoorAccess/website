<script setup lang="ts">
import type { IconName } from '~/data/icons'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 20 })
</script>

<template>
  <Icon :name="`lk:${name}`" :size="size" aria-hidden="true" />
</template>
