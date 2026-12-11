<script setup lang="ts">
/* 5. Live dashboard */
const props = defineProps<{ active: boolean }>()
const n = useCount(() => props.active, 7, 8, 1300, 100)
const arrived = computed(() => n.value === 8)
</script>

<template>
  <div class="live-toast" :class="{ show: arrived }"><span class="av g xs">RS</span><div><b>Riya Shah checked in</b><small>Main door · just now</small></div></div>
  <div class="d-top">
    <span class="d-org"><span class="dot pista" />RM Office</span>
    <span class="av b sm">R</span>
  </div>
  <div class="d-hello">Good morning, Rajal</div>
  <div class="hero-num"><b>{{ n }}</b><span>of 10</span></div>
  <div class="d-caption">people are in the office</div>
  <ScreensDashes :in-count="n" :out="1" />
  <div class="d-trio"><div><b>{{ n }}</b>In</div><div><b>1</b>Out</div><div><b>1</b>Not yet</div></div>
  <div class="lbl mt-l">Latest</div>
  <div class="p" :class="{ fresh: arrived }"><span>Riya Shah</span><span class="tm"><i class="dot pista" />In · 9:12</span></div>
  <div class="p"><span>Rajal Modhvadiya</span><span class="tm"><i class="dot blush" />Out · 11:05</span></div>
  <div class="p"><span>Simran Karangiya</span><span class="tm"><i class="dot grey" />Not yet</span></div>
  <ScreensTabs />
</template>
