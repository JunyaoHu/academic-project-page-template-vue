<script lang="ts" setup>
import { ElRow } from 'element-plus/es/components/row/index.mjs'
import { ElCol } from 'element-plus/es/components/col/index.mjs'
import { ElDivider } from 'element-plus/es/components/divider/index.mjs'
import 'element-plus/theme-chalk/el-row.css'
import 'element-plus/theme-chalk/el-col.css'
import 'element-plus/theme-chalk/el-divider.css'
import { vue3dLoader } from "vue-3d-loader";

</script>

<template>
  <div>
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">3D Model</h1>
    </el-row>

    <el-row justify="center">
      <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="12">
        <div class="caption">Drag to orbit · Scroll to zoom</div>
        <el-row justify="space-evenly">
          <el-col :xs="16" :sm="10" >
            <div class="threed-container">
              <vue3dLoader
              filePath="./model3d/obj/male02.obj"
              mtlPath="./model3d/obj/male02.mtl"
              outputEncoding="sRGB"
              :cameraPosition="{ x: 0, y: 0, z: 300 }"
              :scale="{ x: 1, y: 1, z: 1 }"
              :position="{ x: 0, y: 0, z: 0 }"
              :rotation="{ x: 0, y: 0, z: 0 }"
              :enableDamping="true"
              :dampingFactor="0.05"
              :backgroundColor="'#f2f2f2'"
            />
            </div>
          </el-col>
          <el-col :xs="16" :sm="10" >
            <vue3dLoader
              filePath="./model3d/ply/Lucy100k.ply"
              :cameraPosition="{ x: 100, y: 200, z: 3000 }"
              :scale="{ x: 1, y: 1, z: 1 }"
              :position="{ x: 100, y: 100, z: 100 }"
              :rotation="{ x: 0, y: 3, z: 0 }"
              :enableDamping="true"
              :dampingFactor="0.05"
              :backgroundColor="0xeeeeee"
            ></vue3dLoader>
          </el-col>
        </el-row>
        
        
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
:deep(.viewer-canvas) {
  border-radius: 12px;
  width: 100% !important;
  height: auto !important;
  aspect-ratio: 1 / 1 !important;
}
</style>