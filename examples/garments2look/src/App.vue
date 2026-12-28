<script setup>
import Institutions from './Institutions.vue'
import { defineAsyncComponent, ref, onMounted, computed, provide } from 'vue'
import Reader from './Reader.vue'
import {figureNumber} from './figureNumber'

import BibTeX from './components/sections/BibTeX.vue'
import { project as p } from './project'

import modules from 'virtual:paper-widgets'
const widgets = Object.fromEntries(Object.entries(modules).map(([key,load])=>[key,defineAsyncComponent(load)]))
document.title=p.title
function select(id,key){
  const url=new URL(location.href)
  url.searchParams.set(id,key)
  url.hash=id
  history.replaceState(null,'',url)
}
const copied=ref('')
async function share(id){
  select(id,'Compare')
  try {
    await navigator.clipboard.writeText(location.href)
    copied.value=id
    setTimeout(()=>copied.value='',1800)
  } catch { window.prompt('Copy this link',location.href) }
}
onMounted(()=>{
  const dest=document.getElementById(location.hash.slice(1))
  if(!dest)return
  const observer=new ResizeObserver(()=>dest.scrollIntoView())
  observer.observe(document.querySelector('main'))
  const stop=()=>observer.disconnect()
  for(const event of ['wheel','touchstart','keydown','pointerdown']) window.addEventListener(event,stop,{once:true})
  setTimeout(stop,1600)
})
const look=figureNumber('sample',0,0,p.samples.length-1)
provide('look',look)
const outfit=computed(()=>p.samples[look.value])
function cycle(delta){look.value=(look.value+delta+p.samples.length)%p.samples.length}
</script>
<template>
  <Reader/>
  <main>
    <section id="top" class="spread">
      <div class="intro">
        <small>{{p.venue}} &nbsp; / &nbsp; Dataset</small>
        <h1 :aria-label="p.title"><span>Garments<i>2</i><em>Look</em></span><strong>{{p.title.split(': ')[1]}}</strong></h1>
        <div class="authors"><a v-for="a in p.authors" :key="a.name" :href="a.url" target="_blank" rel="noopener noreferrer">{{a.name}}</a></div>
        <Institutions/>
        <div class="resources"><a v-for="l in p.links" :href="l.url" :key="l.label">{{l.label}} {{l.url.startsWith('#')?'↓':'↗'}}</a></div>
      </div>
      <div class="folio">
        <div class="folio-head"><small>Reference items</small><small>Ground truth</small></div>
        <div class="look" :key="look">
          <div class="rack">
            <img v-for="item in outfit.items" :key="item.src" :src="item.src" :alt="item.name" :title="item.name">
          </div>
          <img class="model" :src="outfit.methods[3].src" :alt="'Ground truth, Figure S'+(10+look)">
        </div>
        <div class="pager">
          <small aria-live="polite">Look 0{{look+1}} / 05</small>
          <div class="dots"><button v-for="(_,i) in p.samples" :key="i" :aria-label="'Look '+(i+1)" :aria-pressed="look===i" @click="look=i"></button></div>
          <button aria-label="Previous look" @click="cycle(-1)">←</button><button aria-label="Next look" @click="cycle(1)">→</button>
        </div>
      </div>
      <a class="jump" href="#visuals">Compare this look &nbsp; ↓</a>
    </section>
    <div class="facts">
      <div v-for="[n,t] in [['80,041','Outfit pairs'],['40','Major categories'],['300+','Subcategories'],['3–12','Items per look']]" :key="t"><b>{{n}}</b>{{t}}</div>
    </div>
    <section id="abstract" class="split"><h2>How is it <em>worn?</em></h2><p>{{p.abstract}}</p></section>
    <section id="visuals" class="panel">
      <small>Figures S10–S14 &nbsp; / &nbsp; Test set</small>
      <h2>One outfit, four views</h2>
      <p class="cue">{{outfit.question}}</p>
      <div class="demo" data-view="Compare"><component :is="widgets.Compare"/></div>
      <div class="protocol">
        <p>Nano Banana and Qwen-Image-Edit-2509 (QIE-2509) use a model image and an outfit board. FT marks the fine-tuned version. The last column shows the target look.</p>
        <button @click="share('visuals')">{{copied?'Copied ✓':'Copy look link ↗'}}</button>
      </div>
    </section>
    <section v-for="(s,i) in p.sections" :key="i" :id="'part-'+i" class="plate">
      <div><small>{{i?'Figure S1':'Figure 2'}}</small><h2>{{s.title}}</h2><p>{{s.text}}</p></div>
      <img :src="s.image" :alt="s.alt">
    </section>
    <section id="citation" class="split"><h2>Cite the paper</h2><BibTeX :entry="p.bibtex"/></section>
  </main>
  <footer><a href="../../#examples">← All examples</a> &nbsp; / &nbsp; <a href="../emotion-director/">Emotion-Director ↗</a><br>Design study · Local preview · Garments2Look &nbsp; / &nbsp; CVPR 2026 &nbsp; · &nbsp; <a href="https://github.com/JunyaoHu/academic-project-page-template-vue">Paperform</a> &nbsp; · &nbsp; <a href="#top">Back to top ↑</a></footer>
</template>
