<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Index of the screen to show. */
    screen: number
    /** Total screens; when set, every screen is mounted and cross-fades (sticky phone). */
    total?: number
    /** Whether the shown screen should play its animation. */
    active?: boolean
    /** Fit the phone to the window height (desktop sticky phone). */
    interactive?: boolean
    glow?: string
  }>(),
  { total: undefined, active: true, interactive: false, glow: undefined },
)

const el = ref<HTMLElement | null>(null)
const indices = computed(() => (props.total ? Array.from({ length: props.total }, (_, i) => i) : [props.screen]))

// Fit the phone to the window height so it never gets cut off.
function onResize() {
  const s = Math.min(0.9, (window.innerHeight - 72 - 64) / 740)
  el.value?.style.setProperty('--fit', String(Math.max(0.55, Number(s.toFixed(3)))))
}

onMounted(() => {
  if (!props.interactive) return
  onResize()
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <div ref="el" class="device" :class="interactive ? 'device-lg' : 'device-sm'">
    <div class="device-glow" :style="glow ? { background: `radial-gradient(circle, ${glow} 0%, transparent 65%)` } : undefined" />
    <div class="phone3d">
      <div class="phone-depth" />
      <div class="phone-frame">
        <span class="key k-vol" />
        <span class="key k-power" />
        <div class="phone-screen">
          <div class="punch" />
          <div class="sbar">
            <span>10:30</span>
            <svg width="54" height="14" viewBox="0 0 54 14" fill="currentColor" aria-hidden="true">
              <path d="M8.5 13 .5 3.6a12.4 12.4 0 0 1 16 0Z" />
              <path d="M35 1v12H23Z" />
              <path d="M44 1.6h1.6V.4h2.8v1.2H50a1 1 0 0 1 1 1v9.8a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V2.6a1 1 0 0 1 1-1Z" />
            </svg>
          </div>
          <div v-for="i in indices" :key="i" class="scr" :class="[`scr-${i}`, { shown: i === screen, play: i === screen && active }]">
            <PhoneScreen :index="i" :active="i === screen && active" />
          </div>
          <div class="glare" />
          <div class="navbar">
            <svg width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" /></svg>
            <svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" stroke-width="2" /><circle cx="9" cy="9" r="3.4" fill="currentColor" /></svg>
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M12.5 2v12L2.5 8Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" /></svg>
          </div>
        </div>
      </div>
    </div>
    <div class="device-floor" />
  </div>
</template>
