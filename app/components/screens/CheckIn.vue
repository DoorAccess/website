<script setup lang="ts">
/* 4. Door tablet: face check-in and unlock */
const props = defineProps<{ active: boolean }>()
const done = useAfter(() => props.active, 1900)
</script>

<template>
  <div class="kiosk" :class="{ done }">
    <div class="k-top">
      <span><span class="dot pista live" />Main door</span>
      <span class="k-term">Tablet 01</span>
    </div>
    <div class="cam">
      <FaceArt />
      <span class="br tl" /><span class="br tr" /><span class="br bl" /><span class="br bt" />
      <span class="scanline" />
      <span class="cam-tag">{{ done ? 'Riya Shah · 99% match' : 'Look at the camera' }}</span>
    </div>
    <div class="unlock">
      <div class="u-ic"><UiIcon name="unlock" :size="26" /></div>
      <div class="u-title">Door unlocked</div>
      <div class="u-sub">Welcome, Riya · clocked in 9:12 am</div>
      <div class="u-chips"><span><UiIcon name="shield" :size="13" />Live face</span><span><UiIcon name="check" :size="13" />99% match</span></div>
      <div class="relock"><span>Relocking in 5 s</span><i /></div>
    </div>
  </div>
</template>
