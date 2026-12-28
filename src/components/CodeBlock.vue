<script setup>
import { onMounted, ref } from 'vue'
const pre = ref()
const language = ref('Code')
const label = ref('Copy code')
let timer
onMounted(() => {
  const tag = pre.value.querySelector('code')?.className.match(/language-([\w+-]+)/)?.[1]
  language.value = ({ js:'JavaScript', py:'Python', ts:'TypeScript' })[tag] || tag || 'Code'
})
async function copy() {
  try {
    await navigator.clipboard.writeText(pre.value.textContent.trimEnd())
    label.value = 'Copied ✓'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(pre.value)
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    label.value = 'Selected · Ctrl+C'
  }
  clearTimeout(timer)
  timer = setTimeout(() => label.value = 'Copy code', 2400)
}
</script>
<template>
  <div class="snippet">
    <div class="bar">
      <span>{{language}}</span>
      <button @click="copy" aria-live="polite">{{label}}</button>
    </div>
    <pre ref="pre"><slot/></pre>
  </div>
</template>
