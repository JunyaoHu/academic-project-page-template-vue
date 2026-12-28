<script setup>
import {ref,onMounted,onUnmounted} from 'vue'
import {project} from './project'
const links=project.homeLinks||[]
const root=ref(),trigger=ref(),open=ref(false)
function outside(e){if(!root.value?.contains(e.target))open.value=false}
function close(){open.value=false;trigger.value?.focus()}
onMounted(()=>document.addEventListener('pointerdown',outside))
onUnmounted(()=>document.removeEventListener('pointerdown',outside))
</script>
<template>
  <div v-if="links.length" class="homes" ref="root" @keydown.esc.stop="close" @focusout="e=>{if(!root.contains(e.relatedTarget))open=false}">
    <button ref="trigger" class="home-button" :aria-expanded="open" aria-controls="home-list" @click="open=!open">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 10L12 2l9 8v11h-7v-7h-4v7H3Z"/></svg>
      Home <svg width="11" height="7" viewBox="0 0 12 7" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l5 5 5-5"/></svg>
    </button>
    <div v-show="open" id="home-list">
      <a v-for="item in links" :key="item.url" :href="item.url" target="_blank" rel="noopener noreferrer" @click="open=false">
        <img v-if="item.logo" :src="item.logo" width="26" height="26" alt="">
        <span><small v-if="item.role">{{item.role}}</small>{{item.label}}</span><span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</template>
<style>
nav>.brand:has(+.homes){margin-right:0}
.homes{position:relative;margin-right:auto}
.home-button{display:flex;align-items:center;gap:7px;border:0;background:none;color:var(--text);font:500 14px Arial;padding:9px 0;cursor:pointer}
.home-button:hover,.home-button[aria-expanded=true]{color:var(--accent)}
.home-button[aria-expanded=true] svg:last-child{transform:rotate(180deg)}
#home-list{position:absolute;top:calc(100% + 7px);left:-12px;background:var(--paper);border:1px solid var(--line);width:min(265px,74vw);padding:6px;border-radius:12px;box-shadow:0 12px 34px #15101122;max-height:70vh;overflow:auto}
#home-list a{display:flex;align-items:center;gap:10px;padding:11px 12px;color:var(--text);font:500 15px/1.45 Arial;border-radius:7px}
#home-list a:hover,#home-list a:focus-visible{background:var(--soft);text-decoration:none}
#home-list small{display:block;font-size:10px}
#home-list span:last-child{margin-left:auto;color:var(--accent)}
#home-list img{object-fit:contain}
nav:has(.homes) .toc{min-width:0}
.institute a,.dark .intro .institute a:not(.brand){color:inherit;text-decoration:underline;text-underline-offset:3px}
@media(max-width:760px){.home-button{font-size:13px;gap:4px}.home-button svg:first-child{display:none}nav:has(.homes){gap:12px}}
</style>
