import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { loadPage } from './skills/academic-project-page/scripts/check.mjs'
import vue from '@vitejs/plugin-vue'

import mdx from '@mdx-js/rollup'
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm';

function pagesBase() {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY || '').split('/')
  if (!repo || repo.toLowerCase() === owner.toLowerCase() + '.github.io') return '/'
  return `/${repo}/`
}

// https://vitejs.dev/config/
export default defineConfig(({mode}) => {
  const {page,files}=loadPage(undefined,mode==='demo')
  const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const title=escape(page.title)
  const desc=(page.abstract||page.affiliation).slice(0,200)
  const meta=[
    {name:'generator',content:'Paperform 2.0.0-preview'},
    {name:'description',content:desc},
    {property:'og:title',content:page.title},
    {property:'og:description',content:desc},
    {property:'og:type',content:'website'},
  ]
  if(page.canonical){
    meta.push({property:'og:url',content:page.canonical})
    if(page.teaser && page.teaser.type!=='video')meta.push({property:'og:image',content:new URL(page.teaser.src,page.canonical).href})
  }
  return {
  define:{__SHOWCASE_SAMPLES__:JSON.stringify(process.env.VITE_SHOWCASE==='yes' && mode==='demo'
    ? JSON.parse(readFileSync('examples/garments2look/paper.json','utf8')).samples : [])},
  build:{copyPublicDir:false,license:{fileName:'THIRD-PARTY.md'}},

  plugins: [
    {
      name:'paper-manifest',
      resolveId(id){
        if(id==='virtual:paper-widgets')return '\0'+id
      },
      load(id){
        if(id!=='\0virtual:paper-widgets')return
        const keys=new Set(page.groups.flatMap(group=>group.items.map(([key])=>key)))
        if(page.commentEnv)keys.add('Comment')
        const entries=[...keys].map(key=>{
          if(!/^[A-Za-z0-9_]+$/.test(key))throw new Error('Invalid component name')
          return key+':()=>import("/src/components/sections/'+key+'.vue")'
        })
        return 'export default {'+entries.join(',')+'}'
      },
      transform(code,id){
        if(page.abstract && id.replaceAll('\\','/').endsWith('/src/project.js'))return 'export const project = '+JSON.stringify(page)
      },
      transformIndexHtml(html){
        return {html:html.replace(/<title>.*?<\/title>/,()=>'<title>'+title+'</title>'),
          tags:meta.map(attrs=>({tag:'meta',attrs,injectTo:'head'}))}
      },
      generateBundle(_,bundle){
        if(Object.keys(bundle).some(file=>/KaTeX_.*\.(woff2?|ttf)$/.test(file))){
          this.emitFile({type:'asset',fileName:'KATEX-FONTS.txt',source:readFileSync('KATEX-FONTS.txt')})
        }
        if(Object.values(bundle).some(chunk=>chunk.type==='chunk' &&
          chunk.moduleIds.some(id=>id.replaceAll('\\','/').includes('/node_modules/echarts/')))){
          this.emitFile({type:'asset',fileName:'ECHARTS-NOTICE.txt',source:readFileSync(new URL('./node_modules/echarts/NOTICE',import.meta.url))})
        }
        for(const fileName of files)this.emitFile({type:'asset',fileName,source:readFileSync('public/'+fileName)})
      }
    },
    vue(),
    mdx({
      jsxImportSource: 'vue',
      remarkPlugins: [
        remarkMath,
        remarkGfm,
      ],
      rehypePlugins: [
        rehypeKatex,
        rehypeHighlight,
      ],
    }),
  ],
  base: process.env.VITE_BASE || pagesBase(),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  }
})
