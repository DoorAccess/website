<script setup lang="ts">
/* 3. Team: enrol a face */
const props = defineProps<{ active: boolean }>()
const done = useAfter(() => props.active, 2100)
</script>

<template>
  <div class="s-title">Add <b>person</b></div>
  <div class="s-sub">Main door tablet</div>
  <div class="fld rv"><label>Name</label><div>Riya Shah</div></div>
  <div class="fld rv d1"><label>Employee code</label><div>EMP-1042</div></div>
  <div class="enrol" :class="{ done }">
    <svg class="enrol-ring" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" fill="none" stroke="#ECE8E1" stroke-width="4" />
      <circle class="arc" cx="100" cy="100" r="92" fill="none" stroke="#5C8A4B" stroke-width="4" stroke-linecap="round" />
    </svg>
    <div class="enrol-face"><FaceArt tone="lemon" /><span class="scanline" /></div>
  </div>
  <div class="enrol-state">{{ done ? 'Face captured' : 'Turn your head slowly' }}</div>
  <div class="toast pop" :class="{ show: done }"><UiIcon name="check" :size="16" />Riya is enrolled. Her face is her key.</div>
</template>
