<script setup lang="ts">
import { story } from '~/data/content'

const { t } = useLanguage()
const steps = story(t)
const active = ref(0)
const stepsEl = ref<HTMLElement>()
const confirmed = ref(false)
const caption = (id: string, label: string) => {
  if (id === 'dashboard') return t('એડમિન ડેશબોર્ડ પર 50માંથી 42 કર્મચારીઓ હાજર છે', 'Admin dashboard with 42 of 50 employees present')
  if (id === 'device' && confirmed.value) return t('સફળ પ્રવેશની લીલી સ્ક્રીન', 'Green check-in confirmation')
  return label
}
const screen = (id: string) => id === 'device' && confirmed.value ? 'success' : id
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) active.value = Number((entry.target as HTMLElement).dataset.index)
    }
  }, { rootMargin: '-45% 0px -45% 0px' })
  stepsEl.value?.querySelectorAll('.step').forEach(el => observer?.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section class="story">
    <div class="wrap story-grid">
      <div ref="stepsEl" class="steps">
        <article v-for="(s, i) in steps" :id="i === 1 ? 'how' : s.screen + '-' + i" :key="i" :data-index="i" class="step" :class="{ 'step-intro': !i, active: active === i }">
          <div class="step-text">
            <template v-if="i === 0">
              <span class="pill-tag"><i />{{ s.label }}</span>
              <h1 class="intro-h">{{ s.title }}<br>{{ s.second }}<br><b>{{ s.bold }}</b></h1>
              <p class="intro-p">{{ s.body }}</p>
              <div class="ctas">
                <DownloadLink class="btn-dark" />
                <a class="btn btn-line" href="#how">{{ t('કેવી રીતે કામ કરે છે?', 'How it works') }}</a>
              </div>
            </template>
            <template v-else>
              <div class="num">0{{ i }} <i /> {{ s.label }}</div>
              <h2 class="step-h">{{ s.title }} <b>{{ s.bold }}</b></h2>
              <p>{{ s.body }}</p>
              <ul v-if="s.points">
                <li v-for="point in s.points" :key="point"><UiIcon name="check" :size="18" />{{ point }}</li>
              </ul>
              <button v-if="s.screen === 'device'" class="text-link" :aria-pressed="confirmed" @click="confirmed = !confirmed">
                {{ confirmed ? t('સ્કેન સ્ક્રીન જુઓ', 'Show the scanner') : t('સફળ સ્કેન જુઓ', 'Show a successful scan') }} <UiIcon name="arrow" />
              </button>
            </template>
          </div>
          <div class="inline-phone"><PhoneDevice :screen="screen(s.screen)" :alt="caption(s.screen, s.label)" :eager="!i" /></div>
        </article>
      </div>
      <div class="stick">
        <PhoneDevice :screen="screen(steps[active]!.screen)" :alt="caption(steps[active]!.screen, steps[active]!.label)" eager />
      </div>
    </div>
  </section>
</template>
