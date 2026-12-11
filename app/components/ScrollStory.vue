<script setup lang="ts">
import { steps } from '~/data/content'

const active = ref(0)
const stepsEl = ref<HTMLElement | null>(null)
let io: IntersectionObserver | undefined

onMounted(() => {
  io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) active.value = Number((e.target as HTMLElement).dataset.index)
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  stepsEl.value?.querySelectorAll('.step').forEach((s) => io!.observe(s))
})
onBeforeUnmount(() => io?.disconnect())
</script>

<template>
  <section id="how" class="story" aria-label="How Lock&amp;Key works">
    <div class="wrap story-grid">
      <div ref="stepsEl" class="steps">
        <article
          v-for="(s, i) in steps"
          :id="s.id"
          :key="s.id"
          :data-index="i"
          class="step"
          :class="{ 'step-intro': i === 0, active: i === active, problem: s.tone === 'problem' }"
        >
          <div class="step-text">
            <template v-if="i === 0">
              <span class="pill-tag"><i />Face check-in · door access · attendance</span>
              <h1 class="intro-h">{{ s.title[0] }}<br><b>{{ s.title[1] }}</b></h1>
              <p class="intro-p">{{ s.body }}</p>
              <div class="ctas">
                <NuxtLink class="btn btn-dark" to="/contact">Book a demo <UiIcon name="arrow" /></NuxtLink>
                <a class="btn btn-line" href="#problem">See how it works</a>
              </div>
              <dl class="proof">
                <div><dt>10 min</dt><dd>to set up an office</dd></div>
                <div><dt>1 tablet</dt><dd>per door, nothing else</dd></div>
                <div><dt>Live</dt><dd>who's in, right now</dd></div>
              </dl>
            </template>
            <template v-else>
              <div class="num">{{ String(i).padStart(2, '0') }} <i /> {{ s.label }}</div>
              <h2 class="step-h">{{ s.title[0] }} <b>{{ s.title[1] }}</b></h2>
              <p>{{ s.body }}</p>
              <ul v-if="s.points">
                <li v-for="p in s.points" :key="p"><UiIcon :name="s.tone === 'problem' ? 'x' : 'check'" :size="18" />{{ p }}</li>
              </ul>
              <blockquote v-if="s.quote" class="quote">{{ s.quote }}</blockquote>
            </template>
          </div>
          <div class="inline-phone" aria-hidden="true">
            <PhoneDevice :screen="i" :active="i === active" :glow="s.glow" />
          </div>
        </article>
      </div>

      <div class="stick" aria-hidden="true">
        <PhoneDevice :screen="active" :total="steps.length" interactive :glow="steps[active]?.glow" />
        <div class="dots">
          <i v-for="(s, i) in steps" :key="s.id" :class="{ on: i === active }" />
        </div>
      </div>
    </div>
  </section>
</template>
