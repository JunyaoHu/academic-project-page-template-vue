<script setup>
import { ref } from 'vue'
const names = ['486','mmk','nina','rupa','tomo']
const chosen = ref(names[0])
</script>
<template>
  <div>
    <img class="portrait" :src="'./image_selector/output/'+chosen+'_model.jpg'" :alt="chosen+' result'">
    <div class="choices">
      <button v-for="name in names" :key="name" :aria-pressed="chosen===name" @click="chosen=name">
        <img :src="'./image_selector/input/'+name+'.png'" :alt="name">
      </button>
    </div>
  </div>
</template>
