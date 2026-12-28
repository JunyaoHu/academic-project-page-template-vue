<script setup>
import {ref,onActivated,onDeactivated,onBeforeUnmount} from 'vue'
import {project} from '../../project'
const root=ref(), duration=ref(0), time=ref(0), speed=ref(1), playing=ref(false)
const grid=ref(false), loop=ref(false), start=ref(0), end=ref(0), error=ref('')
const frame=1/project.fps
const videos=()=>Array.from(root.value?.querySelectorAll('video')||[])
let raf
function ready(){
  const vs=videos()
  if(vs.length && !duration.value && vs.every(v=>Number.isFinite(v.duration)))duration.value=end.value=Math.min(...vs.map(v=>v.duration))
}
function pause(){
  cancelAnimationFrame(raf)
  playing.value=false
  videos().forEach(v=>v.pause())
}
function seek(t){
  time.value=Math.max(0,Math.min(duration.value,t))
  videos().forEach(v=>v.currentTime=time.value)
}
function step(n){pause();seek(time.value+n*frame)}
function tick(){
  if(!playing.value)return
  const [master,...others]=videos()
  time.value=master.currentTime
  if(loop.value && time.value>=end.value-frame/2){
    seek(start.value)
    if(videos().some(v=>v.paused)){play();return}
  }else if(time.value>=duration.value-frame/2){pause();return}
  else for(const v of others)if(!v.seeking&&Math.abs(v.currentTime-time.value)>.075)v.currentTime=time.value
  raf=requestAnimationFrame(tick)
}
async function play(){
  if(loop.value&&(time.value<start.value||time.value>=end.value))seek(start.value)
  else if(time.value>=duration.value-frame/2)seek(0)
  playing.value=true
  try{
    await Promise.all(videos().map(v=>v.play()))
    cancelAnimationFrame(raf)
    if(playing.value)tick()
  }catch(e){if(playing.value){pause();error.value='Playback unavailable. Check the video sources.'}}
}
onActivated(()=>{
  ready()
  if(duration.value)seek(time.value)
})
onDeactivated(pause)
onBeforeUnmount(pause)
</script>
<template>
  <div ref="root" class="lab">
    <div class="clips" :class="{stack:grid}">
      <figure v-for="clip in project.clips" :key="clip.name">
        <video :src="clip.src" :style="{filter:clip.filter}" muted playsinline preload="metadata" @loadedmetadata="ready" @error="error='Video file unavailable'"/>
        <figcaption>{{clip.name}}</figcaption>
      </figure>
    </div>
    <p v-if="error" role="alert">{{error}}</p>
    <fieldset :disabled="!duration">
      <div class="transport">
        <button :aria-label="playing?'Pause':'Play'" @click="playing?pause():play()">{{playing?'Ⅱ':'▶'}}</button>
        <input aria-label="Timeline" type="range" :step="frame" min="0" :max="duration" :value="time" @input="seek(+$event.target.value)">
        <output>{{time.toFixed(2)}} / {{duration.toFixed(2)}} s</output>
      </div>
      <div class="toolbar">
        <button @click="step(-1)">−1 frame</button><button @click="step(1)">+1 frame</button>
        <select aria-label="Speed" v-model="speed" @change="videos().forEach(v=>v.playbackRate=speed)">
          <option v-for="s in [.25,.5,1,2]" :value="s" :key="s">{{s}}×</option>
        </select>
        <button :aria-pressed="loop" @click="loop=!loop">Loop</button>
        <button @click="grid=!grid">{{grid?'Row':'Grid'}}</button>
        <button @click="root.ownerDocument.fullscreenElement?root.ownerDocument.exitFullscreen():root.requestFullscreen()">⛶ Fullscreen</button>
      </div>
      <div v-if="loop" class="toolbar">
        <button :disabled="time>=end-frame" @click="start=time">Set in {{start.toFixed(2)}}</button>
        <button :disabled="time<=start+frame" @click="end=time">Set out {{end.toFixed(2)}}</button>
        <button @click="start=0;end=duration">Reset</button>
      </div>
    </fieldset>
    <p class="hint">Synchronized playback · {{project.fps}} fps<span v-if="!project.abstract"> · Same clip with two color treatments</span></p>
  </div>
</template>
