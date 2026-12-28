<script setup>
import { ref } from 'vue'
const props=defineProps({entry:String})
const lines = props.entry?.trim().split(/\r?\n/) || [
  '@article{junyaohu2023template,',
  '  title   = {Academic Project Page Template Vue},',
  '  author  = {Hu, Junyao},',
  '  journal = {GitHub},',
  '  year    = {2023}',
  '}'
]
const label = ref('Copy BibTeX')
let timer
async function copy() {
  try {
    await navigator.clipboard.writeText(lines.join('\n'))
    label.value = 'Copied ✓'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(document.querySelector('#bibtex'))
    window.getSelection().removeAllRanges()
    window.getSelection().addRange(range)
    label.value = 'Selected · Ctrl+C'
  }
  clearTimeout(timer)
  timer = setTimeout(() => label.value='Copy BibTeX', 2400)
}
</script>
<template>
  <div class="snippet">
    <div class="bar">
      <span>citation.bib</span>
      <button @click="copy" aria-live="polite">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
          <rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5Q15 3 12 3H6Q3 3 3 6V12Q3 15 5 15"/>
        </svg>{{label}}
      </button>
    </div>
    <pre id="bibtex"><code><template v-for="(line,i) in lines" :key="i"><span>{{line.split('{')[0]}}</span>{{line.slice(line.split('{')[0].length)}}{{i < lines.length-1 ? '\n' : ''}}</template></code></pre>
  </div>
</template>
