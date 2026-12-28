<script setup>
import {project as p} from './project'
</script>
<template>
  <p class="institute" v-if="p.institutions?.length">
    <template v-for="(item,i) in p.institutions" :key="item.label"><span v-if="i"> · </span><a v-if="item.url" :href="item.url" target="_blank" rel="noopener noreferrer">{{item.label}}</a><span v-else>{{item.label}}</span></template>
    <template v-if="p.authorNote"><br>{{p.authorNote}}</template>
  </p>
  <p v-else-if="p.affiliation">{{p.affiliation}}</p>
</template>
