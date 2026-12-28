import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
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
export default defineConfig({
  plugins: [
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
})
