<script setup>
import { ref } from 'vue'
const options = ['bottle','box','clip','cup','duck','flim','glass','toy']
const selected = ref(options.slice(0,2))
</script>
<template>
  <div class="pair">
    <figure v-for="(name,i) in selected" :key="i">
      <img :src="'./image_comparison/'+name+'.png'" :alt="name">
      <select v-model="selected[i]" :aria-label="'Object '+(i+1)">
        <option v-for="option in options" :key="option" :value="option">{{option}}</option>
      </select>
    </figure>
  </div>
</template>
