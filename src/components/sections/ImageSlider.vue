<script setup>
import {figureNumber} from '../../figureNumber'
const frame = figureNumber('frame',0,0,9)
const root = import.meta.env.BASE_URL + 'image_slider/huaqiang/'
</script>
<template>
  <div>
    <div class="pair">
      <figure v-for="side in ['input','output']" :key="side">
        <img :src="root+side+'/'+frame+'.png'" :alt="side+' frame '+(frame+1)">
        <figcaption class="caption">{{side}}</figcaption>
      </figure>
    </div>
    <div class="toolbar">
      <input type="range" aria-label="Frame" v-model.number="frame" min="0" max="9">
      <output class="caption">{{ frame+1 }} / 10</output>
    </div>
  </div>
</template>
