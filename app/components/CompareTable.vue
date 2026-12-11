<script setup lang="ts">
import { compareRows } from '~/data/content'

const props = defineProps<{ limit?: number }>()
const rows = computed(() => (props.limit ? compareRows.slice(0, props.limit) : compareRows))
</script>

<template>
  <div class="compare" role="table" aria-label="Registers and keys compared with Lock&amp;Key">
    <div class="cmp-head" role="row">
      <span role="columnheader" class="sr-only">Feature</span>
      <span role="columnheader">Registers + keys</span>
      <span role="columnheader">Lock&amp;Key</span>
    </div>
    <div v-for="[k, before, after] in rows" :key="k" class="cmp-row" role="row">
      <span role="rowheader">{{ k }}</span>
      <span role="cell" class="old">{{ before }}</span>
      <span role="cell" class="new"><UiIcon name="check" :size="16" />{{ after }}</span>
    </div>
  </div>
</template>
