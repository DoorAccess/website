<script setup lang="ts">
defineProps<{ screen: string, alt: string, eager?: boolean }>()
const { lang, t } = useLanguage()
</script>

<template>
  <figure class="handset">
    <div class="statusbar" aria-hidden="true">10:30<i />
      <svg width="40" height="11" viewBox="0 0 40 11" fill="currentColor"><path d="M0 2Q6 -2 12 2L6 10Z M15 10L24 1V10Z M30 2h8v8h-8zM32 0h4v2h-4z" /></svg>
    </div>
    <div class="display">
      <img :key="screen" :src="'/tour/' + lang + '-' + (screen === 'report' ? 'dashboard' : screen) + '.webp'" :alt="alt" width="800" height="1570" :loading="eager ? 'eager' : 'lazy'">
      <div v-if="screen === 'report'" class="export-preview">
        <div>
          <strong>{{ t('હાજરી રિપોર્ટ બનાવો', 'Export attendance') }}</strong>
          <p>{{ t('રિપોર્ટ સમયગાળો', 'Report period') }}</p>
          <div class="period"><span>{{ t('દૈનિક', 'Daily') }}</span><span>{{ t('સાપ્તાહિક', 'Weekly') }}</span><b>{{ t('માસિક', 'Monthly') }}</b></div>
          <p>{{ t('નવેમ્બર 2026', 'November 2026') }}</p>
          <div class="months">
            <span v-for="month in 12" :key="month" :class="{ chosen: month === 11 }">{{ month }}</span>
          </div>
          <p>{{ t('બધા કર્મચારીઓ', 'All employees') }} · Excel (.xlsx)</p>
          <b class="save">{{ t('નિકાસ', 'Export') }}</b>
        </div>
      </div>
    </div>
    <div class="gesture" />
  </figure>
</template>
