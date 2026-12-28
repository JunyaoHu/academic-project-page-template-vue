import {marked} from 'marked'
import {readFileSync,writeFileSync,mkdirSync,cpSync} from 'node:fs'
mkdirSync('dist-showcase/readme',{recursive:true})
cpSync('docs','dist-showcase/docs',{recursive:true})
for(const file of ['EXAMPLES.md','NOTICES.md','CONTRIBUTING.md','examples/README.md','skills/academic-project-page/SKILL.md']){
  cpSync(file,'dist-showcase/'+file)
}
cpSync('skills/academic-project-page/references','dist-showcase/skills/academic-project-page/references',{recursive:true})
for (const [release,zh,submit] of [[false,false],[false,true],[true,false],[true,true],[false,false,true]]) {
const md=readFileSync(submit?'EXAMPLES.md':(release?'RELEASE-NOTES':'README')+(zh?'.zh-CN.md':'.md'),'utf8')
const html=marked.parse(md)
  .replaceAll('href="EXAMPLES.md"','href="submit.html"')
  .replaceAll('href="RELEASE-NOTES.md"','href="release.html"')
  .replaceAll('href="RELEASE-NOTES.zh-CN.md"','href="release-zh.html"')
  .replaceAll('href="README.zh-CN.md"','href="zh.html"')
  .replaceAll('href="README.md"','href="./"')
  .replace(/<h2>([^<]+)<\/h2>/g,(_,title)=>'<h2 id="'+title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-')+'">'+title+'</h2>')
  .replace(/(src|href)="(docs\/|examples\/)/g,'$1="../$2')
  .replace(/href="(?!https?:|#|\.\.\/)([^"]+\.md)"/g,'href="../$1"')
  .replaceAll('http://127.0.0.1:5191/','../')
  .replaceAll('href="../examples/"','href="../#examples"')
writeFileSync('dist-showcase/readme/'+(submit?'submit.html':release?(zh?'release-zh.html':'release.html'):(zh?'zh.html':'index.html')),`<!doctype html><html lang="${zh?'zh-CN':'en'}" ><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Paperform · ${submit?'Submit a site · 推荐作品':release?(zh?'v2.0 更新说明':'v2.0 Release Notes'):(zh?'中文说明':'README')}</title>
<style>body{margin:0;background:#f6f8fa;color:#1f2328;font:16px/1.6 system-ui}main{margin:30px auto;max-width:940px;background:white;border:1px solid #d1d9e0;border-radius:10px;padding:clamp(14px,4vw,48px);overflow-wrap:anywhere}img{max-width:100%}a{color:#0969da}nav{display:flex;gap:20px;flex-wrap:wrap;background:#172235;padding:16px 5%;font-size:14px}nav a{color:white;text-decoration:none}h2{border-bottom:1px solid #d1d9e0;padding-bottom:8px;margin-top:36px}pre,code{background:#f6f8fa;padding:3px;border-radius:5px}pre{padding:18px;overflow:auto}table{display:block;overflow:auto;border-collapse:collapse}td,th{padding:9px;border:1px solid #d1d9e0}blockquote{border-left:4px solid #869cb8;padding-left:16px;margin-left:0}h1{font-size:clamp(34px,6vw,56px);letter-spacing:-.055em;margin:0 0 8px}h1+p{font-size:22px;line-height:1.25;color:#162b54}h1+p+p+p{max-width:680px;color:#425571}table:first-of-type{table-layout:fixed;width:100%;display:table}th{background:#f4f7fc}img{border-radius:12px}details{margin:14px auto}summary{cursor:pointer}</style>
<nav><a href="../">Paperform</a><a href="../#examples"> ${zh?'案例展示':'Gallery'}</a><a href="../examples/garments2look/">Garments2Look ↗</a><a href="../examples/emotion-director/">Emotion-Director ↗</a></nav><main>${html}</main></html>`)
}
