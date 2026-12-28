<script setup>
import { ref } from 'vue'
const source = ref('Local')
</script>

<template>
  <div>
    <el-divider />

    <el-row justify="center">
      <h1 class="section-title">Explainer Video</h1>
    </el-row>

    <!-- 每个网站的视频的iframe可能不一致，最好在这里手动调整 -->
    <el-row justify="center">
      <el-col :xs="24" :sm="20" :md="16" :lg="12" :xl="10" >

        <el-radio-group v-model="source">
          <el-radio-button v-for="name in ['Local','Bilibili','YouTube']" :key="name" :label="name"/>
        </el-radio-group>
        <el-container v-if="source === 'Local'" class="video-container">
          <video controls muted preload="metadata" playsinline>
            <source src="/video/video.mp4" type="video/mp4">
          </video>
        </el-container>
        
        <!-- bilibili -->
        <el-container v-if="source === 'Bilibili'" class="video-container">
          <iframe src="//www.bilibili.com/blackboard/html5mobileplayer.html?bvid=BV1zw68YsEP9" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"></iframe>
        </el-container>

        <!-- youtube -->
        <el-container v-if="source === 'YouTube'" class="video-container">
          <iframe src="https://www.youtube.com/embed/wjZofJX0v4M?si=BFvRyc3n3fFV_f1G" frameborder="0" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </el-container>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>

.video-container{
  margin: 20px 0px 0px 0px;
}

iframe, video {
  aspect-ratio: 16 / 9;
  width: 100%;
}

</style>