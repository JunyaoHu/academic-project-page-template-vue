<script setup>
import HomeLinks from './HomeLinks.vue'
import {ref,onMounted} from 'vue'
import {project} from './project'
const links=[...(import.meta.env.VITE_SHOWCASE==='yes'&&!project.abstract?[['examples','Examples']]:[]),['abstract','Abstract'],...project.groups.map(g=>[g.id,({visuals:'Visuals',media:'Media',spatial:'3D',results:'Results'})[g.id]||g.title]),...(project.sections||[]).map((s,i)=>['part-'+i,s.title]),...(!project.abstract||project.bibtex?[['citation','Cite']]:[])]
const current=ref('')
const percent=ref(0)
const scheme=matchMedia('(prefers-color-scheme: dark)')
const dark=ref(localStorage.theme?localStorage.theme==='dark':scheme.matches)
function paint(){document.documentElement.classList.toggle('dark',dark.value)}
function toggle(){dark.value=!dark.value;localStorage.theme=dark.value?'dark':'light';paint()}
scheme.onchange=()=>{if(!localStorage.theme){dark.value=scheme.matches;paint()}}
paint()
function track(){
  const max=document.documentElement.scrollHeight-innerHeight
  percent.value=100*scrollY/Math.max(max,1)
  const id=scrollY>=max-2?links.at(-1)[0]:links.filter(([id])=>document.getElementById(id)?.getBoundingClientRect().top<140).at(-1)?.[0]
  if(current.value!==id){
    current.value=id
    const link=document.querySelector('nav a[href="#'+id+'"]')
    if(link)link.parentElement.scrollLeft=link.offsetLeft-link.parentElement.clientWidth/2
  }
}
const dialog=ref(), images=ref([]), index=ref(0), scale=ref(1), x=ref(0),y=ref(0)
let drag
function move(n){
  index.value=(index.value+n+images.value.length)%images.value.length
  scale.value=1;x.value=y.value=0
}
function zoom(delta){
  scale.value=Math.min(8,Math.max(1,scale.value+delta))
  if(scale.value===1)x.value=y.value=0
}
function open(e){
  const target=e.target.closest('main img')
  if(!target||target.closest('button,.sample,.reveal:has(input),[data-view=ImageSliderInner],a'))return
  const nodes=[...target.closest('section').querySelectorAll('img')].filter(i=>!i.closest('button,.sample'))
  images.value=nodes.map(i=>({src:i.src,filter:i.style.filter,alt:i.alt}))
  index.value=nodes.indexOf(target)
  move(0);dialog.value.showModal()
}
function pan(e){
  if(!drag)return
  x.value=e.clientX-drag[0];y.value=e.clientY-drag[1]
}
onMounted(()=>{
  track()
  window.addEventListener('scroll',track,{passive:true})
  new ResizeObserver(track).observe(document.body)
  document.addEventListener('click',open)
})
</script>
<template>
  <header>
    <nav>
      <a class="brand" href="#top" aria-label="Top"><svg width="31" viewBox="0 0 36 36" fill="#3068ff"><path d="M1 11 18 2l17 9-17 9zM1 18l5-2.6 12 6.3 12-6.3 5 2.6-17 9zM1 25l5-2.6 12 6.3 12-6.3 5 2.6-17 9z"/></svg><span>Paperform</span></a>
      <HomeLinks/>
      <div class="toc"><a v-for="[id,label] in links" :key="id" :href="'#'+id" :aria-current="current===id?'location':null">{{label}}</a></div>
      <button class="theme" aria-label="Toggle dark mode" :aria-pressed="dark" @click="toggle">{{dark?'☀':'☾'}}</button>
    </nav>
    <div class="progress" :style="{width:percent+'%'}"></div>
  </header>
  <dialog ref="dialog" class="lightbox" @keydown.left.prevent="move(-1)" @keydown.right.prevent="move(1)" @wheel.prevent="zoom($event.deltaY<0?.5:-.5)">
    <div v-if="images.length" class="stage" @pointerdown="e=>{drag=[e.clientX-x,e.clientY-y];e.currentTarget.setPointerCapture(e.pointerId)}" @pointermove="pan" @lostpointercapture="drag=null">
      <img draggable="false" :src="images[index].src" :alt="images[index].alt" :style="{transform:'translate('+x+'px,'+y+'px) scale('+scale+')',filter:images[index].filter}">
    </div>
    <div class="controls">
      <button @click="move(-1)">←</button>{{index+1}} / {{images.length}}<button @click="move(1)">→</button>
      <button @click="zoom(-.5)">−</button><button @click="move(0)">{{scale*100}}%</button><button @click="zoom(.5)">+</button>
      <button @click="dialog.close()">Close</button>
    </div>
  </dialog>
</template>
