<script setup>
import {ref,computed} from 'vue'
import {project} from '../../project'
import {figureNumber} from '../../figureNumber'
const sample=figureNumber('sample',0,0,project.samples.length-1), hidden=ref(false), zoom=figureNumber('zoom',3,2,5), x=ref(50), y=ref(50), root=ref()
const data=computed(()=>project.samples[sample.value])
function inspect(e){
  const r=e.currentTarget.getBoundingClientRect()
  x.value=100*(e.clientX-r.left)/r.width
  y.value=100*(e.clientY-r.top)/r.height
}
</script>
<template>
  <div ref="root" class="lab">
    <div class="toolbar">
      <select aria-label="Sample" v-model="sample"><option v-for="(_,i) in project.samples" :key="i" :value="i">Sample {{i+1}}</option></select>
      <button @click="hidden=!hidden">{{hidden?'Reveal labels':'Hide labels'}}</button>
      <button @click="zoom=zoom===5?2:zoom+1">Zoom {{zoom}}×</button>
      <button @click="root.ownerDocument.fullscreenElement?root.ownerDocument.exitFullscreen():root.requestFullscreen()">⛶ Fullscreen</button>
    </div>
    <div class="methods">
      <figure v-for="(m,i) in data.methods" :key="i">
        <figcaption>{{hidden?'View '+(i+1):m.name}}</figcaption>
        <div class="sample" @pointermove="inspect" @pointerdown="inspect">
          <img :src="m.src||data.src" :alt="hidden?'View '+(i+1):m.name" :style="{filter:m.filter}">
          <i :style="{width:100/zoom+'%',height:100/zoom+'%',left:x*(1-1/zoom)+'%',top:y*(1-1/zoom)+'%'}"></i>
        </div>
        <div class="crop"><img :src="m.src||data.src" :alt="'Detail '+(i+1)" :style="{filter:m.filter,transform:'scale('+zoom+')',transformOrigin:x+'% '+y+'%'}"></div>
      </figure>
    </div>
    <p class="hint">Move or tap to inspect the same region. Select a detail to enlarge it. <span v-if="!project.abstract">Demo uses color filters.</span></p>
  </div>
</template>
