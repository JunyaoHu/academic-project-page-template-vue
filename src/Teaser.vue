<script setup>
import {ref} from 'vue'
import {project} from './project'
const t=project.teaser
const split=ref(41)
</script>
<template>
  <section class="teaser">
    <video v-if="t.type==='video'" :src="t.src" muted autoplay playsinline loop controls/>
    <div v-else class="reveal">
      <img :src="t.src" :alt="t.caption">
      <template v-if="t.type==='compare'">
        <img class="before" :src="t.before" alt="Before" :style="{clipPath:'inset(0 '+(100-split)+'% 0 0)'}">
        <span :style="{left:split+'%'}">↔</span>
        <input type="range" aria-label="Compare teaser" min="0" max="100" v-model="split">
      </template>
    </div>
    <div class="caption">{{t.caption}}</div>
  </section>
</template>
