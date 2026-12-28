import {test,expect} from '@playwright/test'
import {loadPage} from '../skills/academic-project-page/scripts/check.mjs'
const {page:p,files}=loadPage()

test('page contract and local assets',async({page,request})=>{
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await page.goto('./')
  await expect(page).toHaveTitle(p.title)
  const generator=page.locator('meta[name="generator"]')
  await expect(generator).toHaveCount(1)
  await expect(generator).toHaveAttribute('content',/^Paperform 2\.\d+\.\d+(-[\w.-]+)?$/)
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content',p.title)
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content',(p.abstract||p.affiliation).slice(0,200))
  await expect(page.locator('.authors a')).toHaveText(p.authors.map(a=>a.name))
  await expect(page.locator('#citation')).toHaveCount(!p.abstract||p.bibtex?1:0)
  if(p.abstract)await expect(page.locator('#abstract p')).toHaveText(p.abstract)
  await expect(page.locator('.panel .demo')).toHaveCount(p.groups.length)
  for(const path of files){
    const r=await request.head('./'+path)
    expect(r.status(),path).toBe(200)
    expect(r.headers()['content-type'],path).not.toContain('text/html')
  }
  await page.locator('.theme').click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  for(const g of p.groups){
    for(const [key,label] of g.items){
      const section=page.locator('#'+g.id)
      if(g.items.length>1)await section.getByRole('button',{name:label,exact:true}).first().click()
      await expect(section.locator('.demo')).toHaveAttribute('data-view',key)
      await expect(section.locator('.demo > *').first()).toBeVisible()
      if(key==='Carousel')await expect(section.locator('.swiper-initialized')).toBeVisible()
      if(key==='Echart')await expect(section.locator('canvas').first()).toBeVisible()
      if(key==='Latex'||key==='Markdown'){
        const formula=section.locator('.katex-display').first()
        await expect(formula).toBeVisible()
        await expect(section.locator('.katex-error')).toHaveCount(0)
        await page.evaluate(()=>document.fonts.ready)
        expect(await formula.evaluate(el=>el.scrollHeight<=el.clientHeight+1)).toBe(true)
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),key).toBe(true)
    }
  }
  if(!p.abstract){
    await page.getByRole('button',{name:'Markdown',exact:true}).click()
    await page.reload()
    await expect(page.locator('#method .snippet')).toBeVisible()
  }
  expect(errors).toEqual([])
})

test('teaser follows the handle and respects motion preferences',async({page})=>{
  test.skip(p.teaser?.type!=='compare')
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('./')
  const input=page.locator('.reveal input')
  const handle=page.locator('.reveal span')
  const frame=page.locator('.reveal')
  await input.scrollIntoViewIfNeeded()
  await expect(handle).toHaveCSS('transition-timing-function',/cubic-bezier/)
  await input.click({position:{x:30,y:30}})
  await expect(frame).toHaveCSS('outline-style','none')
  await input.press('End')
  await expect(input).toHaveValue('100')
  await page.waitForTimeout(250)
  expect(await frame.evaluate(e=>Math.abs(e.querySelector('span').getBoundingClientRect().left+21-e.getBoundingClientRect().right))).toBeLessThan(1)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(handle).toHaveCSS('transition-duration','0s')
})
test('Home destinations and keyboard dismissal',async({page})=>{
  await page.goto('./')
  const trigger=page.locator('.home-button')
  await expect(page.locator('.brand')).toHaveAttribute('href','#top')
  for(const [i,a] of p.authors.entries()){
    if(a.url)await expect(page.locator('.authors a').nth(i)).toHaveAttribute('href',a.url)
  }
  const institutions=(p.institutions||[]).filter(a=>a.url)
  await expect(page.locator('.institute a')).toHaveCount(institutions.length)
  for(const [i,a] of institutions.entries())await expect(page.locator('.institute a').nth(i)).toHaveAttribute('href',a.url)
  if(!p.homeLinks?.length){await expect(trigger).toHaveCount(0);return}
  await trigger.press('Enter')
  const menu=page.locator('#home-list')
  await expect(menu).toBeVisible()
  await expect(menu.locator('a')).toHaveCount(p.homeLinks.length)
  for(const [i,item] of p.homeLinks.entries()){
    const a=menu.locator('a').nth(i)
    await expect(a).toHaveAttribute('href',item.url)
    await expect(a).toContainText(item.label)
  }
  await page.keyboard.press('Tab')
  await expect(menu.locator('a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})
