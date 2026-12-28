<script lang="ts" setup>
import { ElRow } from 'element-plus/es/components/row/index.mjs'
import { ElCol } from 'element-plus/es/components/col/index.mjs'
import { ElDivider } from 'element-plus/es/components/divider/index.mjs'
import 'element-plus/theme-chalk/el-row.css'
import 'element-plus/theme-chalk/el-col.css'
import 'element-plus/theme-chalk/el-divider.css'
import { VueCompareImage } from 'vue3-compare-image';

const inputImagePath = './image_inner/line.jpg';
const outputImagePath = './image_inner/real.jpg';
</script>

<template>
  <div>
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Image Inner Comparison</h1>
    </el-row>

    <el-row justify="center">
        <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="12">
            <el-row style="margin-top: 20px;" >
                <VueCompareImage 
                    :left-image="inputImagePath" 
                    :right-image="outputImagePath"
                    :hover="false"
                    left-image-alt="Sketch" right-image-alt="Photograph"
                />
            </el-row>
        </el-col>
    </el-row>

  </div>
</template>

<style scoped>

</style>
