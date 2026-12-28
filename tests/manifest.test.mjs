import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {loadPage} from '../skills/academic-project-page/scripts/check.mjs'

test('manifest does not import template assertions or demo assets',()=>{
  const {page,files}=loadPage('skills/academic-project-page/references/example.json')
  assert.equal(page.authors[0].name,'Example Author B')
  assert.equal(files.size,0)
  assert.equal(page.groups.length,0)
  assert.equal(page.bibtex,undefined)
})
test('reject missing inputs, undeclared fields and unsafe assets',t=>{
  const dir=mkdtempSync(join(tmpdir(),'paper-fixture-'))
  t.after(()=>rmSync(dir,{recursive:true}))
  const file=join(dir,'example.json')
  const base={title:'Example',abstract:'Fixture',authors:[{name:'B'}]}
  for(const bad of [{title:''},{authors:[]},{ranking:'1'},{links:[{url:'javascript:void(0)',label:'link'}]},
    ...['../private.jpg','paper/not-found.jpg','paper/../../private.pdf'].map(src=>({teaser:{type:'image',caption:'test',src}}))]){
    writeFileSync(file,JSON.stringify({...base,...bad}))
    assert.throws(()=>loadPage(file))
  }
})
