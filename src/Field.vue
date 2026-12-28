<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
const { kind } = defineProps({ kind: {default: 0} })
const canvas = ref()
let observer
onMounted(() => {
  observer = new ResizeObserver(draw)
  observer.observe(canvas.value)
})
onUnmounted(()=>observer?.disconnect())

function draw() {
  const el = canvas.value
  const d = Math.min(devicePixelRatio,2)
  const w = el.width = el.clientWidth*d, h = el.height = el.clientHeight*d
  if (!w || !h) return
  const ctx = el.getContext('2d')
  const {sin,cos,PI,exp} = Math
  let seed = 92
  const rand = () => (seed = seed*16807%2147483647)/2147483647
  if(kind===1 || kind===2) {
    ctx.translate(w/2,h/2)
    const r = Math.min(w/3.4,h/2.6)
    ctx.scale(r,r)
    for(let i=0;i<42000;i++){
      const a=rand()*2*PI, b=rand()*2*PI
      if(kind===1){
        const t=rand()**1.5*2.8, angle=t*3.6+(i%3)*2*PI/3+rand()*.62
        const x=t*cos(angle),y=.48*t*sin(angle)+(rand()-.5)*.26
        ctx.fillStyle=i%6?'#879dff99':'#fff7db'
        ctx.fillRect(x+.46*y,y-.25*x,rand()*.016,.009)
      }else{
        const t=.87+.34*cos(3*a)+.16*cos(b)
        ctx.fillStyle=sin(a*3+b)>0?'#d8472388':'#83123399'
        ctx.fillRect(t*cos(a*2),t*sin(a*2)*.78+.29*sin(3*a)+.15*sin(b),.012,.012)
      }
    }
    return
  }
  // Sample a height field from back to front, with fine contour lines.
  const step=Math.max(2.6*d,w/640)
  for(let j=0;j<112;j++){
    const z=j/111
    ctx.beginPath()
    for(let i=0;i<=w/step+1;i++){
      const x=i*step/w
      const ridge = .63*exp(-((x-.05-.10*sin(z*6))**2)/.036)
        +.72*exp(-((x-.92+.12*sin(z*5+1))**2)/.034)
      const y=h*(.64+.49*z-ridge*.88*(.55+.42*cos(z*5-2))
        +.073*sin(x*15+z*9)+.036*cos(x*22-z*12)+.014*sin(x*44+z*8))
      ctx.lineTo(i*step,y)
      const noise=rand()**5*h*.14
      ctx.fillStyle='rgba(25,91,248,'+(.22+.75*z)+')'
      const size=d*(.75+z*1.35)
      ctx.fillRect(i*step,y,size,size)
      if(rand()<.36) ctx.fillRect(i*step+rand()*5,y-noise,d,d)
    }
    ctx.strokeStyle='rgba(37,103,255,'+(.09+.22*z)+')'
    ctx.lineWidth=.7*d
    ctx.stroke()
  }
}
</script>
<template><canvas ref="canvas" aria-hidden="true"/></template>
<style scoped>canvas{width:100%;height:100%;display:block}</style>

