<script setup lang="ts">
import { languages, type Language } from '~/data/site'

const { lang, t, local } = useLanguage()
const route = useRoute()
const preference = useCookie<Language>('shakshat-language', { maxAge: 31536000, sameSite: 'lax', path: '/' })
const links = computed(() => [
  ['/how-it-works', t('કેવી રીતે કામ કરે છે?', 'How it works')],
  ['/features', t('સુવિધાઓ', 'Features')],
  ['/faq', t('વારંવાર પૂછાતા પ્રશ્નો', 'FAQs')],
])
const open = ref(false)
const toggle = ref<HTMLButtonElement>()
watch(() => route.fullPath, () => { open.value = false })
function close() {
  open.value = false
  toggle.value?.focus()
}
</script>

<template>
  <header class="nav" :class="{ open }" @keydown.esc="close">
    <div class="wrap nav-row">
      <NuxtLink class="logo" :to="local()"><span class="mark" />Shakshat</NuxtLink>
      <nav class="nav-links" :aria-label="t('મુખ્ય મેનુ', 'Main')">
        <NuxtLink v-for="[path, label] in links" :key="path" :to="local(path)">{{ label }}</NuxtLink>
      </nav>
      <div class="sp" />
      <div class="languages">
        <NuxtLink
v-for="l in languages" :key="l" :lang="l" :hreflang="l" :aria-current="lang === l ? 'true' : undefined"
          :to="{ path: route.path.replace(/^\/(en|gu)\b/, '/' + l), query: route.query, hash: route.hash }"
          @click="preference = l">{{ l === 'gu' ? 'ગુજરાતી' : 'English' }}</NuxtLink>
      </div>
      <DownloadLink class="btn-sm btn-dark" />
      <button ref="toggle" type="button" class="menu-btn" :aria-expanded="open" aria-controls="mobile-menu" :aria-label="t('મેનુ', 'Menu')" @click="open = !open">
        <UiIcon :name="open ? 'x' : 'menu'" />
      </button>
    </div>
    <nav v-show="open" id="mobile-menu" class="mobile-menu">
      <NuxtLink v-for="[path, label] in links" :key="path" :to="local(path)" @click="open = false">{{ label }}</NuxtLink>
      <NuxtLink :to="local('/solutions')">{{ t('ઉદ્યોગો', 'Industries') }}</NuxtLink>
      <NuxtLink :to="local('/download')">{{ t('ડાઉનલોડ', 'Download') }}</NuxtLink>
    </nav>
  </header>
</template>
