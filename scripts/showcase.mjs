import {cpSync,mkdtempSync,rmSync,appendFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {execFileSync} from 'node:child_process'

const base=process.env.VITE_BASE||'/'
if(!/^\/(?:[\w.-]+\/)*$/.test(base)||base.includes('..'))throw Error('Use / or /repo/ as VITE_BASE')
const out=resolve('dist-showcase')
function build(cwd,dir,slug=''){
  const env={...process.env,VITE_BASE:base+(slug?'examples/'+slug+'/':''),VITE_SHOWCASE:'yes',SHOWCASE_CASE:slug}
  delete env.PAPER_FILE
  execFileSync(process.execPath,[resolve('node_modules/vite/bin/vite.js'),'build','--outDir',dir,'--mode',slug?'production':'demo'],{env,cwd,stdio:'inherit'})
}
build('.',out)
for(const slug of ['garments2look','emotion-director']){
  const dir=mkdtempSync(resolve('.case-build-'))
  try{
    for(const name of ['index.html','KATEX-FONTS.txt','vite.config.js','src','skills'])cpSync(name,resolve(dir,name),{recursive:true})
    cpSync('examples/'+slug,dir,{recursive:true})
    appendFileSync(resolve(dir,'src/main.js'),"\nimport './"+(slug==='garments2look'?'atelier':'cinema')+".css'\n")
    build(dir,resolve(out,'examples',slug),slug)
  }finally{rmSync(dir,{recursive:true,force:true})}
}
await import('./readme.mjs')
