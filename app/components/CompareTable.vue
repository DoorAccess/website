<script setup lang="ts">
const { t } = useLanguage()
const rows = [
  [t('હાજરી', 'Daily entries'), t('નામ અને સમય હાથેથી લખો', 'Write names and times by hand'), t('ફેસ સ્કેનથી સમય નોંધાય', 'Record the time with a face scan')],
  [t('હાજર લોકો', 'Headcount'), t('રજિસ્ટરમાં નામ ગણો', 'Count entries in the register'), t('સિંક થયેલી હાજરી ફોનમાં જુઓ', 'View synced totals on your phone')],
  [t('જૂની નોંધ', 'Past attendance'), t('જૂનાં પાનાં શોધો', 'Turn back through pages'), t('તારીખ અને નામ પસંદ કરો', 'Choose a date and employee')],
  [t('પગારની તૈયારી', 'Payday'), t('નોંધો ફરીથી એક્સેલમાં લખો', 'Retype entries into a spreadsheet'), t('માસિક રિપોર્ટ એક્સેલમાં મેળવો', 'Export a monthly Excel report')],
]
</script>

<template>
  <div class="compare" role="table" :aria-label="t('હાજરીની સરખામણી', 'Attendance comparison')">
    <div class="cmp-head" role="row">
      <span role="columnheader">{{ t('કામ', 'Task') }}</span>
      <span role="columnheader">{{ t('રજિસ્ટર', 'Paper register') }}</span>
      <span role="columnheader">Shakshat</span>
    </div>
    <div v-for="[k, before, after] in rows" :key="k" class="cmp-row" role="row">
      <span role="rowheader">{{ k }}</span>
      <span role="cell" class="old">{{ before }}</span>
      <span role="cell" class="new"><UiIcon name="check" :size="16" />{{ after }}</span>
    </div>
  </div>
</template>
