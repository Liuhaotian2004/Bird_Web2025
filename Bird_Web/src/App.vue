<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { ref } from 'vue'
import {
  Document,
  Menu as IconMenu,
  Location,
  Setting,
  Expand,
  Fold,
  Memo,
} from '@element-plus/icons-vue'

const isCollapse = ref(true)
// const isManualCollapse = ref(false) // 记录是否手动点击过
const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
  // isManualCollapse.value = true
}
// // 悬停时展开（前提是当前是收起状态且不是手动点击后保持的状态）
// const handleMouseEnter = () => {
//   if (isCollapse.value && !isManualCollapse.value) {
//     isCollapse.value = false
//   }
// }
// // 离开时收起
// const handleMouseLeave = () => {
//   if (!isManualCollapse.value) {
//     isCollapse.value = true
//   }
// }
</script>

<template>
  <div class="common-layout">
    <el-container style="height: 100vh;">
      <el-aside :width="isCollapse ? '64px' : '300px'" style="transition: width 0.3s;" > 
      <!-- @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave"> -->
        <el-menu default-active="/home" class="el-menu-vertical-demo" :collapse="isCollapse" @open="handleOpen"
          @close="handleClose" router>
          <div style="width: 150px; height: 70px; display: flex; align-items: center;  padding-left: 10px;">
            <el-button size="large" color="#34699A" style="width: 50px;height: 50px" @click="toggleCollapse" circle>
              <el-icon>
                <component :is="isCollapse ? Expand : Fold" />
              </el-icon>
            </el-button>
            <text v-show="!isCollapse"
              style="font-size: 50px; color:#113F67; margin-left: 10px; z-index: 1;">Bird2025</text>
          </div>

          <el-menu-item index="/home">
            <el-icon><location /></el-icon>
            <template #title>比赛介绍</template>
          </el-menu-item>
          <el-menu-item index="/recognition">
            <el-icon><icon-menu /></el-icon>
            <template #title>音频识别</template>
          </el-menu-item>
          <el-menu-item index="/analysis">
            <el-icon>
              <document />
            </el-icon>
            <template #title>模型分析</template>
          </el-menu-item>
          <el-menu-item index="/admin">
            <el-icon>
              <setting />
            </el-icon>
            <template #title>后台管理</template>
          </el-menu-item>
          <el-menu-item index="/encyclopedia">
            <el-icon>
              <Memo />
            </el-icon>
            <template #title>鸟类百科</template>
          </el-menu-item>
        </el-menu>
      </el-aside>
      <el-main style="transition: all 0.3s;">
        <RouterView />
      </el-main>
      <!-- <el-aside width="200px">Aside</el-aside> -->
    </el-container>
  </div>

</template>

<style scoped>
.el-icon {
  font-size: 25px !important;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 100%;
  min-height: 100%;
}

html,
body {
  height: 100%;
  margin: 0;
  padding: 0;
}

.common-layout {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

.el-container {
  height: 100%;
}

.el-header {
  /* background-color: #B3C0D1; */
  /* color: #333; */
  text-align: center;
  line-height: 60px;
}

.el-aside {
  /* background-color: #D3DCE6; */
  /* color: #333; */
  text-align: center;
  line-height: 200px;
}

.el-main {
  /* background-color: #E9EEF3; */
  /* color: #333; */
  text-align: center;
  line-height: 160px;
}
</style>
