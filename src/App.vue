<script setup>
import Field from './Field.vue'
import {project as p} from './project'
import {ref} from 'vue'
import './site.css'
const names=['Minimal','Cinematic','Editorial']
const id=names.findIndex(n=>n.toLowerCase()===(p.theme||new URLSearchParams(location.search).get('theme')))
const prompt='Read AGENTS.md and my paper. Fill src/project.js with verified metadata, links, figures and sections. Preserve author order. Flag missing details. Check the mobile layout and run npm run build. Do not publish.'
const label=ref('Copy prompt')
async function copy(){
 try{await navigator.clipboard.writeText(prompt);label.value='Copied ✓'}
 catch{label.value='Select the prompt above to copy'}
}
if(id>=0) document.title=p.title+' — '+p.subtitle
</script>
<template>
<main v-if="id<0">
<nav><a class="brand" href="./"><svg width="34" viewBox="0 0 36 36" fill="#205bf5"><path d="M1 11 18 2l17 9-17 9zM1 18l5-2.6 12 6.3 12-6.3 5 2.6-17 9zM1 25l5-2.6 12 6.3 12-6.3 5 2.6-17 9z"/></svg>Paperform</a>
<a href="#templates">Templates</a><a href="?legacy">Components</a><a href="#start">Quick start</a>
<a class="git" href="https://github.com/JunyaoHu/academic-project-page-template-vue">GitHub ↗</a></nav>
<div class="hero"><Field/><section>
<small>● &nbsp; OPEN-SOURCE VUE TEMPLATE &nbsp; / &nbsp; V2</small>
<h1>Academic project <em>pages</em></h1>
<p>Turn your paper into an interactive research website.<br>Start with a template and customize it with AI.</p>
<div class="actions"><a class="primary" href="#templates">Explore templates &nbsp; ↓</a><a href="#start">✧ &nbsp; Start with AI</a></div>
</section></div>
<section id="templates"><div class="heading"><h2>Choose a style</h2><span>One paper, three layouts.</span></div>
<div class="grid"><a v-for="(name,n) in names" :key="name" :href="'?theme='+name.toLowerCase()">
<div class="thumb" :class="name"><Field :kind="n"/><strong>{{p.title}}</strong></div>
<b>{{name}} <span>↗</span></b></a></div></section>
<section id="start"><small>QUICK START</small><h2>Build with AI</h2>
<p>Open the v2 folder in your coding assistant. Attach your paper and figures, then paste this prompt.</p>
<blockquote>{{prompt}}</blockquote><button class="primary" @click="copy">{{label}}</button>
<details><summary>Prefer to edit manually?</summary>Run npm ci and npm run dev. Edit src/project.js, set theme to minimal, cinematic or editorial, then run npm run build.</details></section>
</main>
<article v-else :class="names[id]">
<nav v-if="!p.theme"><a href="./">← Templates</a><a v-for="(name,n) in names" :key="name" :aria-current="id===n?'page':null" :href="'?theme='+name.toLowerCase()">{{name}}</a></nav>
<div class="cover"><div><small>{{p.venue}}</small><h1>{{p.title}}</h1><h2>{{p.subtitle}}</h2><p>{{p.authors}}</p>
<a v-for="link in p.links" :key="link.label" :href="link.url">{{link.label}} ↗ &nbsp;</a></div>
<img v-if="p.image" :src="p.image" :alt="p.subtitle"><Field v-else :kind="id"/></div>
<section v-for="s in p.sections" :key="s.title"><h2>{{s.title}}</h2><p>{{s.text}}</p><img v-if="s.image" :src="s.image" :alt="s.alt || s.title"></section>
</article>
</template>
