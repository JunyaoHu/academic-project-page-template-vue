import { readFileSync, existsSync, readdirSync, writeFileSync } from 'node:fs'
const pkg=JSON.parse(readFileSync('package-lock.json','utf8'))
const rows=[]
for(const dir of Object.keys(pkg.packages).sort()){
  if(!dir||!existsSync(dir+'/package.json'))continue
  const {name,version,license}=JSON.parse(readFileSync(dir+'/package.json','utf8'))
  const notices=readdirSync(dir).filter(f=>/^(license|licence|copying|notice)([.-]|$)/i.test(f))
  rows.push([name,version,typeof license==='string'?license:'Review',notices.join(', ')||'Review'].join(' | '))
}
writeFileSync('docs/PACKAGES.md','# Installed packages\n\nLocal installation snapshot including development tools. Review indicates a missing declaration or no top-level notice file matched by name. Platform-specific packages can vary.\n\n| Package | Version | Declared license | Notice filenames |\n| --- | --- | --- | --- |\n'+rows.map(r=>'| '+r+' |').join('\n')+'\n')
console.log(rows.length,'installed;',rows.filter(r=>r.includes('Review')).length,'review flags')
