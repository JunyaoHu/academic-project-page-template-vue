<script setup lang="ts">
import { ElRow } from 'element-plus/es/components/row/index.mjs'
import { ElCol } from 'element-plus/es/components/col/index.mjs'
import { ElDivider } from 'element-plus/es/components/divider/index.mjs'
import { ElButton } from 'element-plus/es/components/button/index.mjs'
import 'element-plus/theme-chalk/el-row.css'
import 'element-plus/theme-chalk/el-col.css'
import 'element-plus/theme-chalk/el-divider.css'
import 'element-plus/theme-chalk/el-button.css'
import { onBeforeUnmount, ref } from 'vue'

const props = defineProps({ src: { type: String, default: '3dgs/cotton-mirror.splat' } })
import { project } from '../../project'
const url = new URL(project.scene || props.src, new URL(import.meta.env.BASE_URL, document.baseURI)).href
const host = ref<HTMLElement>()
const state = ref('idle')
let viewer: any
const controller = new AbortController()
let disposed = false

async function release() {
  const current = viewer
  viewer = undefined
  try { await current?.dispose() } catch (error) { console.warn(error) }
  host.value?.replaceChildren()
}

onBeforeUnmount(() => {
  disposed = true
  controller.abort()
  void release()
})

async function load() {
  let objectUrl = ''
  state.value = 'loading'
  try {
    const GaussianSplats3D = await import('@mkkellogg/gaussian-splats-3d')
    if (disposed) return
    // Handle HTTP errors before handing data to the viewer's internal loader.
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const file = await response.blob()
    if (disposed) return
    const path = new URL(url).pathname.toLowerCase()
    const { SceneFormat } = GaussianSplats3D
    const format = path.endsWith('.ksplat') ? SceneFormat.KSplat
      : path.endsWith('.ply') ? SceneFormat.Ply : SceneFormat.Splat
    if (!file.size || file.type.includes('text/html') ||
        (format === SceneFormat.Splat && file.size % 32 !== 0)) {
      throw new Error('Invalid scene file')
    }
    objectUrl = URL.createObjectURL(file)
    viewer = new GaussianSplats3D.Viewer({
      'rootElement': host.value,
      'cameraUp': [0, -1, 0],
      'initialCameraPosition': [-2.13, -0.50, -4.63],
      'initialCameraLookAt': [-0.08, 0.89, -1.36],
      'sharedMemoryForWorkers': false,
    });
    await viewer.addSplatScene(objectUrl, {
      format,
      'splatAlphaRemovalThreshold': 5,
      'showLoadingUI': false,
      'position': [0, 1, -1],
      'rotation': [0, 0, 0, 1],
      'scale': [0.18, 0.18, 0.18]
    })
    if (disposed) return
    viewer.start()
    viewer.perspectiveControls?.stopListenToKeyEvents()
    viewer.orthographicControls?.stopListenToKeyEvents()
    state.value = 'ready'
  } catch (error) {
    if (disposed) return
    console.error('3DGS load failed', url, error)
    await release()
    state.value = 'error'
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl)
  }
}
</script>

<template>
    <div>
      <el-divider />
  
      <el-row justify="center">
        <h1 class="section-title">3DGS Model</h1>
      </el-row>
  
      <el-row justify="center">
        <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="12">
          <el-col :xs="24" :sm="24" style="margin: 0px auto;">
            <div class="scene">
              <div ref="host" class="viewport"></div>
              <div v-if="state !== 'ready'" class="overlay" aria-live="polite">
                <p v-if="state === 'error'">
                  Could not display the scene. Check the
                  <a :href="url" target="_blank" rel="noopener">model file</a>
                  and WebGL support.
                </p>
                <strong v-if="state === 'idle'">{{project.scene ? project.title : 'Cotton mirror'}}</strong>
                <el-button type="primary" round :disabled="state === 'loading'" @click="load">
                  {{ state === 'loading' ? 'Loading…' : state === 'error' ? 'Retry' : 'Explore in 3D' }}
                </el-button>
              </div>
            </div>
          </el-col>
        </el-col>
      </el-row>
    </div>
  </template>


<style scoped>
.scene {
  width: 100%;
  position: relative;
  aspect-ratio: 16 / 9;
  min-height: 220px;
  overflow: hidden;
  border-radius: 16px;
  background: radial-gradient(#ffffff25 1px,transparent 1.5px) 0 0/18px 18px, radial-gradient(ellipse at top, #234269, #101827);
}
.viewport, .overlay { position: absolute; inset: 0; }
.overlay {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 18px;
  padding: 1rem;
  text-align: center;
  color: white;
}
.scene .overlay p { color: white; }
.overlay a { color: #a5dcff; }
</style>
