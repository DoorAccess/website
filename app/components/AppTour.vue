<script setup lang="ts">
import { tour } from '~/data/content'

const { t } = useLanguage()
const appShots = tour(t)

const track = ref<HTMLElement | null>(null)
const atStart = ref(true)
const atEnd = ref(false)

function update() {
  const t = track.value
  if (!t) return
  atStart.value = t.scrollLeft < 8
  atEnd.value = t.scrollLeft + t.clientWidth > t.scrollWidth - 8
}
function move(dir: 1 | -1) {
  const t = track.value
  if (!t) return
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  t.scrollBy({ left: dir * Math.max(298, t.clientWidth * 0.5), behavior: calm ? 'auto' : 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('resize', update)
})
onBeforeUnmount(() => window.removeEventListener('resize', update))
</script>

<template>
  <section id="app" class="block tour" aria-labelledby="app-h">
    <div class="wrap tour-head">
      <div>
        <p class="eyebrow">{{ t('એપની ઝલક', 'App tour') }}</p>
        <h2 id="app-h" class="h2">{{ t('ખાતું બનાવવાથી લઈને', 'From sign-up to') }} <b>{{ t('પહેલી હાજરી સુધી.', 'first check-in.') }}</b></h2>
        <p class="sec-lead">{{ t('આગળનાં પગલાં જોવા બાજુમાં સરકાવો.', 'Scroll sideways to see each step.') }}</p>
      </div>
      <div class="tour-nav">
        <button type="button" class="back" :aria-label="t('પાછલી સ્ક્રીન', 'Previous screens')" :disabled="atStart" @click="move(-1)"><UiIcon name="arrow" /></button>
        <button type="button" :aria-label="t('આગળની સ્ક્રીન', 'Next screens')" :disabled="atEnd" @click="move(1)"><UiIcon name="arrow" /></button>
      </div>
    </div>
    <ol ref="track" class="tour-track" tabindex="0" :aria-label="t('એપની સ્ક્રીન', 'App screens, in order')" @scroll.passive="update">
      <li v-for="([screen, title, body], i) in appShots" :key="screen">
        <PhoneDevice :screen="screen" :alt="title" />
        <p class="n">{{ t('પગલું', 'Step') }} {{ i + 1 }}</p>
        <h3>{{ title }}</h3>
        <p>{{ body }}</p>
      </li>
    </ol>
  </section>
</template>
