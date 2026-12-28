<script setup>
import Page from '../mds/md.mdx'
import CodeBlock from '../CodeBlock.vue'
</script>
<template>
  <div><Page :components="{ pre: CodeBlock }"/></div>
</template>
