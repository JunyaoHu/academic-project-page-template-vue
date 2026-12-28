<script setup>
import {computed} from 'vue'
import {project} from '../../project'
import {figureNumber} from '../../figureNumber'
const mask=figureNumber('modules',0,0,7)
const enabled=computed({
  get:()=>Object.keys(stages).filter((_,i)=>mask.value & (1<<i)),
  set:keys=>mask.value=Object.keys(stages).reduce((n,k,i)=>keys.includes(k)?n|(1<<i):n,0)
})
const stages={Contrast:'contrast(1.55)',Color:'saturate(1.8)',Exposure:'brightness(1.15)'}
const filter=computed(()=>Object.keys(stages).filter(k=>enabled.value.includes(k)).map(k=>stages[k]).join(' '))
const src=project.ablationImages?.[0] || project.samples[0].src
</script>
<template>
  <div>
    <div class="pair">
      <figure><img :src="src" alt="Original"><figcaption>Baseline</figcaption></figure>
      <figure><img :src="project.ablationImages?.[mask] || src" :style="{filter:project.ablationImages?'none':filter}" alt="Selected configuration"><figcaption>{{enabled.length}} / 3 enabled</figcaption></figure>
    </div>
    <div class="toolbar">
      <label v-for="(_,key) in stages" :key="key"><input type="checkbox" :value="key" v-model="enabled">{{key}}</label>
      <button @click="enabled=[]">Reset</button>
    </div>
    <p class="hint">Toggle processing steps to isolate their effects. <span v-if="!project.ablationImages">Live filter demo, no measured scores.</span></p>
  </div>
</template>
