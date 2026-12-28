<script setup>
import { defineAsyncComponent, ref } from 'vue'
import Field from './Field.vue'
import Abstract from './components/sections/Abstract.vue'
import BibTeX from './components/sections/BibTeX.vue'
import { project as p } from './project'

const modules = import.meta.glob('./components/sections/*.vue')
const widgets = {}
for (const [path, load] of Object.entries(modules)) {
  widgets[path.split('/').pop().slice(0,-4)] = defineAsyncComponent(load)
}
const active = ref(Object.fromEntries(p.groups.map(g => [g.id,g.items[0][0]])))
document.title = p.title
</script>

<template>
  <header>
    <nav>
      <a href="#top" class="brand" aria-label="Back to top">
        <svg width="32" viewBox="0 0 36 36" fill="#205bf5"><path d="M1 11 18 2l17 9-17 9zM1 18l5-2.6 12 6.3 12-6.3 5 2.6-17 9zM1 25l5-2.6 12 6.3 12-6.3 5 2.6-17 9z"/></svg>
        <span>Paperform</span>
      </a>
      <a href="#abstract">Abstract</a>
      <a href="#visuals">Visuals</a>
      <a href="#spatial">3D</a>
      <a href="#results">Results</a>
      <a href="#citation">Cite</a>
    </nav>
  </header>
  <main>
    <div class="hero" id="top">
      <Field/>
      <section>
        <small>{{p.venue}}</small>
        <h1>{{p.title}}</h1>
        <div class="authors">
          <a v-for="author in p.authors" :key="author.name" :href="author.url">{{author.name}}</a>
        </div>
        <p>{{p.affiliation}}</p>
        <div class="actions">
          <a v-for="link in p.links" :key="link.label" :href="link.url">{{link.label}}</a>
        </div>
      </section>
    </div>
    <section id="abstract" class="panel prose"><Abstract/></section>
    <section v-for="(group,index) in p.groups" :id="group.id" :key="group.id" class="panel">
      <small>FIG. {{String(index+1).padStart(2,'0')}}</small>
      <h2>{{group.title}}</h2>
      <div class="switches" :aria-label="group.title" role="group">
        <button v-for="[key,label] in group.items" :key="key"
          :aria-pressed="active[group.id]===key" @click="active[group.id]=key">{{label}}</button>
      </div>
      <div class="demo" :data-view="active[group.id]">
        <component :is="widgets[active[group.id]]"/>
      </div>
    </section>
    <section id="citation" class="panel prose">
      <h2>BibTeX</h2><BibTeX/>
    </section>
    <section v-if="p.commentEnv" class="panel"><h2>Discussion</h2><component :is="widgets.Comment"/></section>
  </main>
  <footer>Inspired by <a href="https://nerfies.github.io/">Nerfies</a> · Built with Vue and Vite ·
    <a href="https://github.com/JunyaoHu/academic-project-page-template-vue">Junyao Hu ↗</a>
  </footer>
  <el-backtop :right="18" :bottom="24"/>
</template>
