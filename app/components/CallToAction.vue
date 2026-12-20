<script setup lang="ts">
const { t, local } = useLanguage()
</script>

<template>
  <section class="cta">
    <h2>{{ t('આજે જ જોડાઓ.', 'Join early.') }}<br><b>{{ t('આજીવન મફત વાપરો.', 'Keep attendance free for life.') }}</b></h2>
    <p>{{ t('તમારી ટીમની હાજરી ગુજરાતીમાં કે અંગ્રેજીમાં રાખો.', 'Manage attendance in Gujarati or English.') }}</p>
    <div class="ctas">
      <DownloadLink class="btn-light" />
      <NuxtLink class="btn btn-ghost" :to="local('/how-it-works')">{{ t('શરૂઆત કેવી રીતે કરવી?', 'Setup guide') }}</NuxtLink>
    </div>
  </section>
</template>
