<script setup lang="ts">
/* 0. Home: the app's dashboard */
const props = defineProps<{ active: boolean }>()
const n = useCount(() => props.active, 0, 7, 350, 120)
</script>

<template>
  <div class="d-top">
    <span class="d-org"><span class="dot pista" />RM Office</span>
    <span class="av b sm">R</span>
  </div>
  <div class="d-hello">Good morning, Rajal</div>
  <div class="hero-num"><b>{{ n }}</b><span>of 10</span></div>
  <div class="d-caption">people are in the office</div>
  <ScreensDashes :in-count="n" :out="n === 7 ? 2 : 0" />
  <div class="d-trio"><div><b>7</b>In</div><div><b>2</b>Out</div><div><b>1</b>Not yet</div></div>
  <div class="lbl mt-l">Latest</div>
  <div class="p rv d2"><span>Riya Shah</span><span class="tm"><i class="dot pista" />In · 9:12</span></div>
  <div class="p rv d3"><span>Rajal Modhvadiya</span><span class="tm"><i class="dot blush" />Out · 11:05</span></div>
  <div class="p rv d4"><span>Simran Karangiya</span><span class="tm"><i class="dot grey" />Not yet</span></div>
  <ScreensTabs />
</template>
