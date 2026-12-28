import { defineConfig } from '@playwright/test'
const [owner,repo]=(process.env.GITHUB_REPOSITORY||'').split('/')
const base = process.env.VITE_BASE || (repo && repo.toLowerCase()!==owner.toLowerCase()+'.github.io' ? '/'+repo+'/' : '/')
const url = 'http://127.0.0.1:5198'+base
export default defineConfig({
  testDir:'tests',testMatch:'**/*.spec.js',
  workers:1,
  use:{baseURL:url,channel:process.env.PW_CHANNEL||undefined,trace:'retain-on-failure'},
  webServer:{ command:'npm run preview -- --host 127.0.0.1 --strictPort --port 5198',url },
  projects:[390,1440].map(width=>({name:String(width),use:{viewport:{width,height:960}}}))
})
