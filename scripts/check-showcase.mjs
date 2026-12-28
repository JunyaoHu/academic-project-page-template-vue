import {chromium,firefox,webkit} from 'playwright'
import assert from 'node:assert/strict'
const root=process.argv[2]||'http://127.0.0.1:5191/'
for (const engine of [chromium,firefox,webkit]){
  const browser=await engine.launch(engine===chromium?{channel:process.env.PW_CHANNEL||undefined}:{})
  try{
    for(const width of [390,1440]){
      const p=await browser.newPage({viewport:{width,height:920},reducedMotion:'reduce'})
      p.setDefaultTimeout(6000)
      const errors=[]
      p.on('pageerror',e=>errors.push(e.message))
      p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
      const layout=async()=>{
        await p.evaluate(async()=>{await document.fonts.ready})
        assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+p.url())
      }
      await p.goto(root+'readme/')
      await p.locator('main h1').waitFor()
      await layout()
      await p.locator('main img').first().evaluate(img=>img.decode())
      await p.goto(root+'#examples')
      await p.locator('#examples').waitFor()
      await layout()
      for(const button of await p.locator('.picker button').all()){
        await button.click()
        await p.locator('#examples img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())))
      }
      await p.locator('.outfit .preview').click()
      await p.waitForSelector('.model')
      assert.equal(await p.locator('.lab select').inputValue(),'4')
      await layout()
      await p.locator('footer a[href*="emotion-director"]').click()
      await p.waitForSelector('.strip')
      await p.locator('.subject button').last().click()
      await p.locator('.strip button').last().click()
      assert.equal(await p.locator('.readout b').textContent(),'Fear')
      await layout()
      await p.locator('footer a[href*="#examples"]').click()
      await p.locator('.emotion .picker button').last().click()
      await p.locator('.emotion .preview').click()
      await p.waitForSelector('.readout')
      assert.equal(await p.locator('.readout b').textContent(),'Sadness')
      assert.deepEqual(errors,[])
      console.log(engine.name(),width,'passed')
      await p.close()
    }
  }catch(e){console.error(engine.name(),e.message.slice(0,500));process.exitCode=1}
  finally{await browser.close()}
}
