import {chromium} from '@playwright/test'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'

const [url,dir]=process.argv.slice(2)
if(!dir || !['127.0.0.1','localhost','[::1]'].includes(new URL(url).hostname))
  throw Error('Pass a local preview URL and an output directory outside the site')
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({channel:process.env.PW_CHANNEL||undefined})
const report=[]
try {
  for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:width===390?844:960},hasTouch:width===390,reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    await page.goto(url)
    await page.locator('h1').first().waitFor()
    await page.evaluate(async()=>{
      await document.fonts.ready
      await Promise.all([...document.images].map(i=>{i.loading='eager';return i.decode().catch(()=>{})}))
    })
    await page.waitForTimeout(400)
    for(const mode of ['light','dark']){
      await page.emulateMedia({colorScheme:mode})
      await page.waitForTimeout(250)
      const metrics=await page.evaluate(()=>{
        const h=document.querySelector('h1').getBoundingClientRect()
        const imgs=[...document.querySelectorAll('main img, main video, main canvas')]
        return {overflow:document.documentElement.scrollWidth-innerWidth,
          titleHeight:Math.round(h.height),titleBottom:Math.round(h.bottom),
          firstScreenMedia:imgs.filter(i=>{const r=i.getBoundingClientRect();return r.width>80&&r.height>60&&r.top<innerHeight&&r.bottom>0}).length,
          missingAlt:imgs.filter(i=>i.tagName==='IMG'&&!i.hasAttribute('alt')).length,
          broken:[...document.images].filter(i=>i.src&&!i.naturalWidth).map(i=>i.src)}
      })
      await page.screenshot({path:join(dir,width+'-'+mode+'.png'),fullPage:true})
      report.push({width,mode,...metrics,errors:[...errors]})
      if(metrics.overflow>1||metrics.broken.length||errors.length)process.exitCode=1
    }
    await page.close()
  }
} finally {await browser.close()}
await writeFile(join(dir,'review.json'),JSON.stringify(report,null,2))
console.table(report)
