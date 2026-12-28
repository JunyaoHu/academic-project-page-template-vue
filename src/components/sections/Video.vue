<script setup>
import { ref, onDeactivated, onActivated } from 'vue'
const sources = {
  Local: import.meta.env.BASE_URL + 'video/video.mp4',
  Bilibili: 'https://www.bilibili.com/blackboard/html5mobileplayer.html?bvid=BV1zw68YsEP9',
  YouTube: 'https://www.youtube.com/embed/wjZofJX0v4M'
}
const source = ref('Local')
const local = ref()
const visible = ref(true)
onDeactivated(()=>{local.value?.pause(); visible.value=false})
onActivated(()=>visible.value=true)
</script>
<template>
  <div class="player">
    <div class="screen">
      <video ref="local" v-if="source === 'Local'" controls muted playsinline preload="metadata" :src="sources.Local"/>
      <iframe v-else-if="visible" :key="source" :title="source + ' video'" :src="sources[source]"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen/>
    </div>
    <div class="toolbar">
      <span class="caption">Source</span>
      <button v-for="(_,name) in sources" :key="name" :aria-pressed="source === name"
        @click="source=name">{{name}}</button>
    </div>
  </div>
</template>
<style scoped>
.screen { width:100%; aspect-ratio:16/9; margin-inline:auto; background:#0b1427; border-radius:14px; overflow:hidden }
.screen :is(video,iframe) { display:block; width:100%; height:100%; object-fit:contain; border:0 }
</style>
