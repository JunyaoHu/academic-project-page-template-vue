import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

const out = 'dist-showcase'
const base = process.env.VITE_BASE
if (base !== '/academic-project-page-template-vue/') throw Error('Unexpected Pages base')
const routes = [
  '', 'examples/garments2look/', 'examples/emotion-director/',
  'readme/', 'readme/zh.html', 'readme/release.html',
  'readme/release-zh.html', 'readme/submit.html'
]
for (const route of routes) {
  const file = route.endsWith('.html') ? route : route + 'index.html'
  const source = readFileSync(out + '/' + file, 'utf8')
  if (!route.startsWith('readme/') && !source.includes('src="' + base + route + 'assets/')) {
    throw Error('Incorrect asset base for ' + file)
  }
  const dest = out + '/v2/' + file
  mkdirSync(dirname(dest), { recursive: true })
  const url = base + route
  writeFileSync(dest, `<!doctype html><html lang="en"><meta charset="utf-8">
<title>Paperform</title><link rel="canonical" href="${url}">
<script>location.replace(${JSON.stringify(url)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${url}"><a href="${url}">Open Paperform</a></html>`)
}
writeFileSync(out + '/version.json', JSON.stringify({ commit: process.env.GITHUB_SHA || 'local' }))
