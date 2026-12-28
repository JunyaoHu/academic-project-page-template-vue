import { existsSync, readFileSync, statSync, realpathSync, readdirSync } from 'node:fs'
import { resolve, relative, sep } from 'node:path'
import { pathToFileURL } from 'node:url'
import { project as demo } from '../../../src/project.js'

const fail = message => { throw new Error(message) }
function text(value, field) {
  if (typeof value !== 'string' || !value.trim() || /^(TODO|TBD|YOUR NAME|PLACEHOLDER)$/i.test(value.trim())) fail('Missing or placeholder '+field)
  return value
}
function link(url) {
  text(url,'URL')
  if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) fail('Expected an HTTP(S) URL: '+url)
}
function keys(obj, allowed) {
  for (const name of Object.keys(obj)) if (!allowed.split(' ').includes(name)) fail('Unknown field: '+name)
}
export function loadPage(path = process.env.PAPER_FILE || 'paper.json', forceDemo=false) {
  const files = new Set()
  const paper = !forceDemo && (existsSync(path) || path!=='paper.json' || !!process.env.PAPER_FILE)
  function asset(value, kind='image') {
    const name=text(value,'asset').replace(/^\.\//,'')
    if (!/^[\w./-]+$/.test(name) || name.split('/').some(part=>!part||part==='..'||part==='.') || (paper&&!name.startsWith('paper/'))) fail('Invalid public path: '+name)
    const file=resolve('public',name)
    if (!existsSync(file)||!statSync(file).isFile()||!statSync(file).size) fail('Missing or empty: '+name)
    if (relative(realpathSync('public'),realpathSync(file)).split(sep).includes('..')) fail('Asset outside public: '+name)
    const types={image:/\.(png|webp|jpe?g|avif|gif)$/i,video:/\.(webm|mp4)$/i,scene:/\.(k?splat|ply)$/i}
    if (paper&&!types[kind].test(name)) fail('Wrong '+kind+' type: '+name)
    files.add(name)
  }
  if (!paper) {
    for(const folder of ['carousel','image_inner','image_comparison','image_selector','image_slider','video']){
      for(const file of readdirSync('public/'+folder,{recursive:true})){
        if(statSync('public/'+folder+'/'+file).isFile())asset(folder+'/'+file.replaceAll('\\','/'))
      }
    }
    for(const file of ['3dgs/cotton-mirror.splat','model3d/ply/Lucy100k.ply','model3d/obj/male02.obj','model3d/obj/male02.mtl','model3d/obj/readme.txt'])asset(file)
    for(const match of readFileSync('public/model3d/obj/male02.mtl','utf8').matchAll(/^map_Kd (.+)$/gm))asset('model3d/obj/'+match[1].trim())
    if(demo.commentEnv)asset('twikoo/twikoo.junyaohu.js')
    for(const g of demo.groups)for(const [key] of g.items)if(!existsSync('src/components/sections/'+key+'.vue'))fail('Missing component '+key)
    return {page:demo,files}
  }
  const p=JSON.parse(readFileSync(path,'utf8').replace(/^\uFEFF/,''))
  keys(p,'title authors venue affiliation links abstract teaser samples clips fps scene sections bibtex canonical homeLinks institutions authorNote'+(process.env.SHOWCASE_CASE==='emotion-director'?' scenes art pipeline':''))
  text(p.title,'title');text(p.abstract,'abstract')
  if(!Array.isArray(p.authors)||!p.authors.length)fail('Authors required')
  for(const a of p.authors){ keys(a,'name url');text(a.name,'author');if(a.url)link(a.url) }
  for(const k of ['venue','affiliation','bibtex'])if(k in p)text(p[k],k)
  if(p.canonical)link(p.canonical)
  if(p.authorNote)text(p.authorNote,'author note')
  for(const key of ['homeLinks','institutions']){
    if(key in p && !Array.isArray(p[key]))fail('Expected '+key+' array')
    for(const entry of p[key]||[]){
      keys(entry,key==='homeLinks'?'label role url logo':'label url')
      text(entry.label,key+' label')
      if(key==='homeLinks'||entry.url)link(entry.url)
      if(entry.role)text(entry.role,'role')
      if(entry.logo)asset(entry.logo)
    }
  }
  p.links??=[]
  for(const a of p.links){keys(a,'label url');text(a.label,'link label');link(a.url)}
  if(p.bibtex){
    if(!/^@\w+\s*[{(]/.test(p.bibtex.trim()))fail('Invalid BibTeX opening')
    p.links.push({label:'BibTeX',url:'#citation'})
  }
  if(p.teaser){
    const t=p.teaser
    keys(t,'type src before caption')
    if(!['video','image','compare'].includes(t.type))fail('Unknown teaser type')
    text(t.caption,'caption');asset(t.src,t.type==='video'?'video':'image')
    if(t.type==='compare')asset(t.before)
  }
  p.groups=[]
  if(p.samples){
    if(!Array.isArray(p.samples)||!p.samples.length)fail('Empty samples')
    for(const s of p.samples){
      if(process.env.SHOWCASE_CASE==='garments2look'){
        keys(s,'methods items question')
        text(s.question,'inspection cue')
        if(!s.items?.length || s.methods?.[3]?.name!=='Ground truth')fail('Missing outfit data')
        for(const item of s.items){text(item.name,'item');asset(item.src)}
      } else keys(s,'methods')
      if(!Array.isArray(s.methods)||s.methods.length<2)fail('Need two methods')
      for(const m of s.methods){keys(m,'name src');text(m.name,'method');asset(m.src)}
      if(new Set(s.methods.map(m=>m.src)).size!==s.methods.length)fail('Duplicate comparison image')
    }
    p.groups.push({id:'visuals',title:'Visual comparisons',items:[['Compare','Compare']]})
  }
  if(p.clips){
    if(!Array.isArray(p.clips)||p.clips.length<2||!Number.isFinite(p.fps)||p.fps<=0)fail('Need two clips and positive fps')
    for(const c of p.clips){keys(c,'name src');text(c.name,'clip');asset(c.src,'video')}
    if(new Set(p.clips.map(c=>c.src)).size!==p.clips.length)fail('Duplicate clip')
    p.groups.push({id:'media',title:'Video comparison',items:[['Sync','Sync player']]})
  }
  if(p.scene){asset(p.scene,'scene');p.groups.push({id:'spatial',title:'3D scene',items:[['GaussianSplats3D','Gaussian splats']]})}
  if(p.sections && !Array.isArray(p.sections))fail('Expected sections array')
  for(const s of p.sections||[]){
    keys(s,'title text image alt');text(s.title,'section title');text(s.text,'section text')
    if(s.image){asset(s.image);text(s.alt,'alt text')}
  }
  if(p.scenes){
    if(p.scenes.length!==2 || p.art?.length!==3)fail('Expected two scenes and three art comparisons')
    for(const s of p.scenes){
      text(s.input,'input');text(s.name,'scene')
      if(s.frames?.length!==4)fail('Four emotions per scene required')
      for(const f of s.frames){asset(f.src);text(f.name,'emotion');text(f.prompt,'rewrite');if(!/^#[a-f0-9]{6}$/i.test(f.color))fail('Invalid color')}
    }
    for(const a of p.art){asset(a.original);asset(a.styled);text(a.name,'emotion')}
    asset(p.pipeline)
  }
  return {page:p,files}
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const {page,files}=loadPage(process.argv[2])
  console.log(page.abstract?'Paper':'Demo',page.title,'|',files.size,'assets |',page.groups.map(g=>g.id).join(', '))
}
