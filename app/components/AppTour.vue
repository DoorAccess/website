<script setup lang="ts">
import { appShots } from '~/data/content'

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
        <p class="eyebrow">The app</p>
        <h2 id="app-h" class="h2">From sign-up to first check-in, <b>it's this easy.</b></h2>
        <p class="sec-lead">Real screens from the Shakshat Android app. Scroll sideways to walk through it.</p>
      </div>
      <div class="tour-nav">
        <button type="button" class="back" aria-label="Previous screens" :disabled="atStart" @click="move(-1)"><UiIcon name="arrow" /></button>
        <button type="button" aria-label="Next screens" :disabled="atEnd" @click="move(1)"><UiIcon name="arrow" /></button>
      </div>
    </div>
    <ol ref="track" class="tour-track" tabindex="0" aria-label="App screens, in order" @scroll.passive="update">
      <li v-for="(s, i) in appShots" :key="s.img">
        <div class="shot"><img :src="`/app/${s.img}.webp`" :alt="s.alt" width="540" height="1200" loading="lazy" decoding="async"></div>
        <p class="n">Step {{ i + 1 }}</p>
        <h3>{{ s.title }}</h3>
        <p>{{ s.body }}</p>
      </li>
    </ol>
  </section>
</template>
