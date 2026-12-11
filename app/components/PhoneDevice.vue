<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    /** Index of the screen to show. */
    screen: number
    /** Total screens; when set, every screen is mounted and cross-fades (sticky phone). */
    total?: number
    /** Whether the shown screen should play its animation. */
    active?: boolean
    /** Follow the pointer and fit to the window height (desktop sticky phone). */
    interactive?: boolean
    glow?: string
  }>(),
  { total: undefined, active: true, interactive: false, glow: undefined },
)

const el = ref<HTMLElement | null>(null)
const indices = computed(() => (props.total ? Array.from({ length: props.total }, (_, i) => i) : [props.screen]))

// Fit the phone to the window height so it never gets cut off.
// Styles are written straight to the element, so pointer moves never re-render the phone.
function onResize() {
  const s = Math.min(0.9, (window.innerHeight - 72 - 64) / 740)
  el.value?.style.setProperty('--fit', String(Math.max(0.55, Number(s.toFixed(3)))))
}

// Gentle 3D tilt that follows the pointer.
let raf = 0
function onMove(e: PointerEvent) {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    const node = el.value
    if (!node) return
    const r = node.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
    const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
    node.style.setProperty('--ry', `${(-12 + dx * 16).toFixed(2)}deg`)
    node.style.setProperty('--rx', `${(5 - dy * 8).toFixed(2)}deg`)
    node.style.setProperty('--gx', `${(50 + dx * 60).toFixed(1)}%`)
  })
}

onMounted(() => {
  if (!props.interactive) return
  onResize()
  window.addEventListener('resize', onResize)
  const fine = window.matchMedia('(pointer: fine)').matches
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine && !calm) window.addEventListener('pointermove', onMove, { passive: true })
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('pointermove', onMove)
})
</script>

<template>
  <div ref="el" class="device" :class="interactive ? 'device-lg' : 'device-sm'">
    <div class="device-glow" :style="glow ? { background: `radial-gradient(circle, ${glow} 0%, transparent 65%)` } : undefined" />
    <div class="phone3d">
      <div class="phone-depth" />
      <div class="phone-frame">
        <span class="key k-action" />
        <span class="key k-vol1" />
        <span class="key k-vol2" />
        <span class="key k-power" />
        <div class="phone-screen">
          <div class="island" />
          <div class="sbar">
            <span>9:41</span>
            <svg width="52" height="13" viewBox="0 0 52 13" aria-hidden="true">
              <g fill="currentColor">
                <rect x="0" y="9" width="3" height="4" rx="1" /><rect x="5" y="6" width="3" height="7" rx="1" />
                <rect x="10" y="3" width="3" height="10" rx="1" /><rect x="15" y="1" width="3" height="12" rx="1" />
              </g>
              <rect x="26.5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
              <rect x="28" y="2" width="17" height="9" rx="2" fill="currentColor" />
            </svg>
          </div>
          <div v-for="i in indices" :key="i" class="scr" :class="[`scr-${i}`, { shown: i === screen, play: i === screen && active }]">
            <PhoneScreen :index="i" :active="i === screen && active" />
          </div>
          <div class="glare" />
          <div class="home-ind" />
        </div>
      </div>
    </div>
    <div class="device-floor" />
  </div>
</template>
