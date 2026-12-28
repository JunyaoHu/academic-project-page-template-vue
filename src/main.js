import { createApp } from 'vue'

async function mount() {
  if (new URLSearchParams(location.search).has('legacy')) {
    const [{default: Legacy}, {default: ElementPlus}] = await Promise.all([
      import('./Legacy.vue'), import('element-plus'),
      import('element-plus/dist/index.css'), import('./assets/font/font.css')
    ])
    createApp(Legacy).use(ElementPlus).mount('#app')
  } else {
    const {default: App} = await import('./App.vue')
    createApp(App).mount('#app')
  }
}
mount()
