<script setup>
import { ElBacktop } from 'element-plus/es/components/backtop/index.mjs'
import 'element-plus/theme-chalk/el-backtop.css'
import Institutions from './Institutions.vue'
import { defineAsyncComponent, ref, onMounted } from 'vue'
import Showcase from './Showcase.vue'
const showcase=import.meta.env.VITE_SHOWCASE==='yes'
import Reader from './Reader.vue'
import Teaser from './Teaser.vue'

import Field from './Field.vue'
import Abstract from './components/sections/Abstract.vue'
import BibTeX from './components/sections/BibTeX.vue'
import { project as p } from './project'

import modules from 'virtual:paper-widgets'
const widgets = Object.fromEntries(Object.entries(modules).map(([key,load])=>[key,defineAsyncComponent(load)]))
const active = ref(Object.fromEntries(p.groups.map(g => [g.id,g.items[0][0]])))
document.title = p.title
const params = new URLSearchParams(location.search)
for(const g of p.groups){
  const key=params.get(g.id)
  if(g.items.some(item=>item[0]===key)) active.value[g.id]=key
}
function select(id,key){
  active.value[id]=key
  const url=new URL(location.href)
  url.searchParams.set(id,key)
  url.hash=id
  history.replaceState(null,'',url)
}
const copied=ref('')
async function share(id){
  select(id,active.value[id])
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
</script>

<template>
  <Reader/>
  <main>
    <div class="hero" id="top">
      <Field/>
      <section>
        <small>{{p.venue}}</small>
        <h1>{{p.title}}</h1>
        <div class="authors">
          <a v-for="author in p.authors" :key="author.name" :href="author.url" target="_blank" rel="noopener noreferrer">{{author.name}}</a>
        </div>
        <Institutions/>
        <div class="actions">
          <a v-if="showcase && !p.abstract" href="#examples">Explore examples ↓</a>
          <a v-if="showcase && !p.abstract" href="readme/">README ↗</a>
          <a v-for="link in (showcase && !p.abstract ? p.links.slice(0,1) : p.links)" :key="link.label" :href="link.url">{{link.label}}</a>
        </div>
      </section>
    </div>
    <Teaser v-if="p.teaser"/>
    <Showcase v-if="showcase && !p.abstract"/>
    <section id="abstract" class="panel prose"><template v-if="p.abstract"><h2>Abstract</h2><p>{{p.abstract}}</p></template><Abstract v-else/></section>
    <section v-for="(group,index) in p.groups" :id="group.id" :key="group.id" class="panel">
      <button class="share" @click="share(group.id)">{{copied===group.id?'Copied ✓':'↗ Copy link'}}</button>
      <small>FIG. {{String(index+1).padStart(2,'0')}}</small>
      <h2>{{group.title}}</h2>
      <div v-if="group.items.length>1" class="switches" :aria-label="group.title" role="group">
        <button v-for="[key,label] in group.items" :key="key"
          :aria-pressed="active[group.id]===key" @click="select(group.id,key)">{{label}}</button>
      </div>
      <div class="demo" :data-view="active[group.id]">
        <KeepAlive><component :is="widgets[active[group.id]]"/></KeepAlive>
      </div>
    </section>
    <section v-for="(section,i) in p.sections" :id="'part-'+i" :key="i" class="panel prose">
      <h2>{{section.title}}</h2><p>{{section.text}}</p>
      <img v-if="section.image" :src="section.image" :alt="section.alt" style="max-width:100%" loading="lazy">
    </section>
    <section v-if="!p.abstract || p.bibtex" id="citation" class="panel prose">
      <h2>BibTeX</h2><BibTeX :entry="p.bibtex"/>
    </section>
    <section v-if="p.commentEnv" class="panel"><h2>Discussion</h2><component :is="widgets.Comment"/></section>
  </main>
  <footer>Inspired by <a href="https://nerfies.github.io/">Nerfies</a> · Built with Vue and Vite ·
    <a href="https://github.com/JunyaoHu/academic-project-page-template-vue">Junyao Hu ↗</a> · Adapted website design · <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
  </footer>
  <el-backtop :right="18" :bottom="24"/>
</template>
