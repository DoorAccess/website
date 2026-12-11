<script setup lang="ts">
import { solutions } from '~/data/pages'
</script>

<template>
  <section id="for" class="block block-white" aria-labelledby="for-h">
    <div class="wrap">
      <p class="eyebrow">Who are our customers</p>
      <h2 id="for-h" class="h2">Built for every place with <b>a door and a team.</b></h2>
      <p class="sec-lead">Pick your industry to see the problem you face today and how Shakshat solves it.</p>
      <div class="grid4">
        <NuxtLink v-for="s in solutions" :key="s.slug" class="use" :to="`/solutions/${s.slug}`">
          <div class="ic" :class="`tone-${s.tone}`"><UiIcon :name="s.icon" /></div>
          <h3>{{ s.name }}</h3>
          <div class="half">
            <span class="tag bad"><UiIcon name="x" :size="14" />Problem</span>
            <p>{{ s.problem }}</p>
          </div>
          <div class="half fix">
            <span class="tag good"><UiIcon name="check" :size="14" />Solution</span>
            <p>{{ s.solution }}</p>
          </div>
          <span class="more">See how it works <UiIcon name="arrow" :size="16" /></span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
