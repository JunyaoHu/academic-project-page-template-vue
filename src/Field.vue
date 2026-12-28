<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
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
  const {sin,cos,exp} = Math
  let seed = 92
  const rand = () => (seed = seed*16807%2147483647)/2147483647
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

