<script setup>
import {ref} from 'vue'
const samples = __SHOWCASE_SAMPLES__
const outfit=ref(0)
const mood=ref(2)
const looks=['Coat','Stripes','Layers','Argyle','Linen']
const emotions=['Awe','Excitement','Anger','Sadness']
const colors=['#98d7ff','#ffca6e','#ff795d','#c2bbff']
</script>
<template>
<section id="examples">
  <small>Project gallery</small>
  <h2>Two papers. Two ways to explore.</h2>
  <p>Switch outfits or emotions below, then open the full study with your selection.</p>
  <div class="studies">
    <article class="outfit">
      <a class="preview" :href="'examples/garments2look/?sample='+outfit" aria-label="Open Garments2Look">
        <div class="wardrobe">
          <img v-for="i in [0,1,2]" :key="i" :src="'examples/garments2look/'+samples[outfit].items[i].src" loading="lazy" :alt="'Reference item '+(i+1)">
        </div>
        <img class="look" :src="'examples/garments2look/'+samples[outfit].methods[3].src" loading="lazy" :alt="looks[outfit]">
        <div class="label"><small>CVPR · 2026</small><h3>Garments<i>2Look</i></h3><span>Outfit-level virtual try-on</span></div>
      </a>
      <div class="picker"><button v-for="(label,i) in looks" :key="label" :aria-pressed="outfit===i" @click="outfit=i">{{label}}</button></div>
      <a :href="'examples/garments2look/?sample='+outfit">Inspect the outfit <span>↗</span></a>
    </article>
    <article class="emotion" :style="{'--tone':colors[mood]}">
      <a class="preview" :href="'examples/emotion-director/?take='+mood" aria-label="Open Emotion-Director">
        <img class="scene" :src="'examples/emotion-director/paper/'+emotions[mood].toLowerCase()+'.jpeg'" :alt="emotions[mood]" loading="lazy">
        <div class="label"><small>IEEE TAFFC · 2026</small><h3>Emotion<br><i>Director</i></h3><span>Emotion-aware image generation</span></div>
      </a>
      <div class="picker"><button v-for="(label,i) in emotions" :key="label" :aria-pressed="mood===i" @click="mood=i">{{label}}</button></div>
      <a :href="'examples/emotion-director/?take='+mood">Explore the scene <span>↗</span></a>
    </article>
  </div>
  <p class="notice">Template demonstrations using paper figures. These previews are separate from the authors’ official sites.</p>
</section>
</template>
<style scoped>
#examples{padding-top:72px;width:min(1160px,92%);text-align:left}
h2{margin:8px 0 0}
p{margin:10px 0 30px;color:var(--secondary)}
.studies{display:grid;grid-template-columns:1fr 1fr;gap:22px}
article{border-radius:18px;overflow:hidden;container-type:inline-size}
.outfit{background:#f3eee5;color:#231f1a;--tone:#a33921}
.emotion{background:#101014;color:white}
.preview{display:block;color:inherit!important;height:55cqw;position:relative;overflow:hidden;isolation:isolate}
.preview img{cursor:pointer}.preview{cursor:pointer}
.label{position:absolute;left:6%;top:19%;z-index:1}
.label small{color:var(--tone);font-size:2.1cqw}
.label span{font-size:2.55cqw}
h3{font:bold 10cqw/.86 Arial;letter-spacing:-.07em;margin:3cqw 0}
.outfit h3{font:normal 6.8cqw/1 Georgia;letter-spacing:-.07em}
i{color:var(--tone)}
.emotion i{font-style:normal}
.look,.scene,.wardrobe{position:absolute;right:0;top:0;height:100%;object-fit:cover}
.look{width:34%;object-fit:contain;background:#e6e2db}
.wardrobe{right:35%;width:11%;display:grid;grid-template-rows:repeat(3,1fr);gap:4px}
.wardrobe img{width:100%;height:100%;min-height:0;object-fit:contain;background:#f1f1f1}
.scene{width:78%;mask-image:linear-gradient(90deg,transparent,#000 75%)}
.picker,article>a:not(.preview){display:flex;align-items:center;padding:3.4cqw 5cqw;gap:1cqw;border-top:1px solid color-mix(in srgb,currentColor 17%,transparent)}
button{cursor:pointer;border:0;background:none;color:inherit;border-radius:24px;padding:1.4cqw 1.9cqw;font:500 clamp(11px,2.65cqw,16px) Arial}
button:hover{text-decoration:underline}
button[aria-pressed=true]{color:white;background:var(--tone)}
.emotion button[aria-pressed=true]{color:#111}
#examples article>a:not(.preview){color:inherit;justify-content:space-between;font-weight:bold;font-size:clamp(15px,3.5cqw,20px)}
.notice{font-size:13px;margin-top:18px}
@media(max-width:840px){.studies{grid-template-columns:1fr}.picker{flex-wrap:wrap}}
</style>
