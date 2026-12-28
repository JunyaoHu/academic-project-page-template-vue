<script setup>
import { ref } from 'vue'
const lines = [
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
<style scoped>
.snippet { border-radius:18px; overflow:hidden; background:#101c33; color:#e3ecff; text-align:left }
.bar,.bar button { display:flex; align-items:center; gap:8px }
.bar { justify-content:space-between; padding:14px 22px; border-bottom:1px solid #ffffff22; color:#bacbeb; font:14px var(--mono) }
.bar button { cursor:pointer; border:1px solid #ffffff26; color:white; background:#ffffff0c; border-radius:8px; padding:8px 12px }
.bar button:hover { background:#ffffff20 }
#bibtex { margin:0; padding:24px; white-space:pre-wrap; overflow-wrap:anywhere; font:clamp(13px,1.25vw,16px)/1.85 var(--mono) }
code { font:inherit }
code span { color:#87cbff }
code span:first-child { color:#bdaaff }
</style>
