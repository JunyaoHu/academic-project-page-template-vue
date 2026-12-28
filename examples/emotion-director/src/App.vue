<script setup>
import { computed,ref,onMounted } from 'vue'
import {project as p} from './project'
import {figureNumber} from './figureNumber'
import Reader from './Reader.vue'
import Institutions from './Institutions.vue'
import BibTeX from './components/sections/BibTeX.vue'

const take=figureNumber('take',2,0,7)
const scene=computed(()=>p.scenes[Math.floor(take.value/4)])
const frame=computed(()=>scene.value.frames[take.value%4])
const art=figureNumber('style',1,0,2)
const pair=computed(()=>p.art[art.value])
const message=ref('Share view ↗')
function change(i){take.value=i*4+(i===0?2:0)}
async function share(){
  const url=new URL(location.href)
  url.hash='top'
  try{await navigator.clipboard.writeText(url.href);message.value='Copied ✓';setTimeout(()=>message.value='Share view ↗',1800)}
  catch{window.prompt('Copy this link',url.href)}
}
onMounted(()=>{
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
})
</script>
<template>
  <Reader/>
  <main>
    <section id="top" :style="{'--signal':frame.color}">
      <div class="theatre">
        <div class="poster">
          <img :key="frame.src" :src="frame.src" :alt="frame.prompt">
          <div class="readout"><span>FIG 01 &nbsp; / &nbsp; {{scene.name}}</span><b>{{frame.name}}</b></div>
        </div>
        <div class="copy">
          <small><i></i> IEEE TAFFC &nbsp; / &nbsp; 2026</small>
          <h1 :aria-label="p.title">Emotion<span>Director</span></h1>
          <h2>{{p.title.split(': ')[1]}}</h2>
          <p class="byline">Guoli Jia* &nbsp; Junyao Hu* &nbsp; <a href="#team">+ 9 authors</a></p>
          <div class="buttons"><a :href="p.links[0].url" target="_blank" rel="noopener">Read paper ↗</a><a href="#abstract">Method ↓</a><a href="#citation">BibTeX</a></div>
        </div>
      </div>
      <div class="deck">
        <div class="subject">
          <small>01 &nbsp; / &nbsp; Scene</small>
          <div class="toggle"><button v-for="(s,i) in p.scenes" :key="s.name" :aria-pressed="scene===s" @click="change(i)">{{s.name}}</button></div>
        </div>
        <div class="moods">
          <small>02 &nbsp; / &nbsp; Target emotion</small>
          <div class="strip">
            <button v-for="(f,i) in scene.frames" :key="f.name" :aria-pressed="f===frame" @click="take=p.scenes.indexOf(scene)*4+i">
              <img :src="f.src" alt="">{{f.name}}
            </button>
          </div>
        </div>
      </div>
      <div class="rewrite">
        <small>Rewritten prompt</small>
        <p aria-live="polite">{{scene.input.slice(0,-1)}}<span>{{frame.prompt.slice(scene.input.length-1)}}</span></p>
        <button @click="share">{{message}}</button>
      </div>
    </section>
    <section id="abstract" class="chapter">
      <small>01 &nbsp; / &nbsp; Method</small>
      <h2>How do you draw a feeling?</h2>
      <p>{{p.abstract}}</p>
      <div class="steps">
        <article><h3>MC-Agent</h3>Multiple agents propose visible details for the intended emotion, revise the description and check it against the original scene.</article>
        <article><h3>MC-Diffusion</h3>Parallel attention branches combine visual prompts with text. Negative-emotion preference training helps separate different feelings for the same subject.</article>
      </div>
      <img class="pipeline" :src="p.pipeline" alt="Figure 3. MC-Agent prompt rewriting and MC-Diffusion training with preference pairs.">
    </section>
    <section id="art" class="chapter">
      <small>02 &nbsp; / &nbsp; Art design &nbsp; / &nbsp; Figure 12</small>
      <h2>Changing the medium</h2>
      <p>Compare each output with a second generation that includes an artistic style suffix, such as “oil painting”. Look at the edges, light and texture. Which details still carry the intended feeling?</p>
      <div class="toggle"><button v-for="(a,i) in p.art" :key="a.name" :aria-pressed="art===i" @click="art=i">{{a.name}}</button></div>
      <div class="diptych">
        <figure v-for="(key,i) in ['original','styled']" :key="key"><img :src="pair[key]" :alt="pair.name+' · '+key"><figcaption>{{i?'With style suffix':'Emotion-Director'}}</figcaption></figure>
      </div>
      <aside><b>Where it breaks down</b> Strengthening an emotion can change the subject itself. In Figure 14, a brown bear becomes a white bear. The authors also report difficulty combining opposing emotions.</aside>
    </section>
    <section id="team" class="chapter">
      <small>03 &nbsp; / &nbsp; {{p.venue}}</small>
      <h2>Authors</h2>
      <div class="authors"><a v-for="a in p.authors" :key="a.name" :href="a.url" target="_blank" rel="noopener">{{a.name}}</a></div>
      <Institutions/>
      <p class="source">Figures and prompts follow the journal submission manuscript. The <a :href="p.links[1].url">earlier arXiv version ↗</a> has a different title and author list.</p>
    </section>
    <section id="citation" class="chapter">
      <small>04 &nbsp; / &nbsp; Citation</small><h2>Cite this work</h2>
      <BibTeX :entry="p.bibtex"/>
    </section>
  </main>
  <footer><a href="../../#examples">← All examples</a> &nbsp; / &nbsp; <a href="../garments2look/">Garments2Look ↗</a><br>Design study · Local preview · <a href="#top">Emotion-Director ↑</a> &nbsp; / &nbsp; <a href="https://github.com/JunyaoHu/academic-project-page-template-vue">Paperform ↗</a></footer>
</template>
