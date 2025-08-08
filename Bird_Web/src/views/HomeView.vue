<script setup lang="ts">
import { ref } from 'vue'
import { onMounted } from 'vue'
import { RouterView,useRouter, useRoute } from 'vue-router'
import { Search,
         Avatar,
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const input1 = ref('')
const isCollapse = ref(false)
const activeIndex = ref('1')
const activeIndex2 = ref('1')
const handleSelect = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const AsideCollapse = () => {
  isCollapse.value = !isCollapse.value
}

onMounted(() => {
  if (route.path === '/home') {
    router.replace('/home/background')
  }
})

</script>

<template>
  <main style="padding: 20px;">
    <el-row :gutter="20" justify="space-between" style="line-height: 1; margin-bottom: 10px;">
      <el-col :span="22">
        <el-input v-model="input1" style="height: 50px; width: 100%;" placeholder="搜索关键字" :prefix-icon="Search" />
      </el-col>

      <el-col :span="2" style="display: flex; justify-content: flex-end;">
        <el-button size="large" color="#58A0C8" style="width: 50px; height: 50px;" circle @click="AsideCollapse">
          <el-icon size="40" color="white">
            <Avatar />
          </el-icon>
        </el-button>
      </el-col>
    </el-row>
    <el-row justify="center" align="flex-start" style="margin-top: -10px; height:50px">
      <!-- 左边文本区域 -->
      <el-col :span="7" style="display: flex; justify-content: flex-start;">
        <el-row>
          <a href="https://www.kaggle.com/competitions/birdclef-2025/overview"
          style="text-decoration: none; color: inherit;">
          <span style="font-weight: bold; font-size: 30px;">
            BirdCLEF+ 2025
          </span>
        </a>
        </el-row>
        <el-row>
          <text></text>
        </el-row>
      </el-col>
      <!-- 右边 logo 图片区域 -->
      <el-col :span="3" style="display: flex; align-items: center; justify-content: center; border-radius: 20px;">
        <img src="..\assets\header.png" alt="logo" style="width: 100%; height: auto;" />
      </el-col>
    </el-row>
    <el-row style="margin-top: 100px;width: 100%;">
      <el-col>
        <el-menu :default-active="$route.path" class="el-menu-demo" mode="horizontal" @select="handleSelect" router>
          <el-menu-item index="/home/background">比赛背景</el-menu-item>
          <el-menu-item index="/home/DataDescribe">数据描述</el-menu-item>
          <el-menu-item index="/home/ModelDescribe">模型简介</el-menu-item>
          <el-menu-item index="/home/DataAnalysis">数据分析</el-menu-item>
        </el-menu>
      </el-col>
    </el-row>
    <aside v-show="isCollapse"
      style="position: fixed; top: 80px; right: 20px; width: 200px; height: 300px; background-color: #58A0C8; border-radius: 10px; padding: 20px; box-shadow: 0 0 10px rgba(0,0,0,0.1); z-index: 1000;">
      <p style="font-weight: bold; font-size: 18px; margin-bottom: 10px;">个人中心</p>
      <el-button type="primary" style="margin-bottom: 10px;" plain>个人资料</el-button>
      <el-button type="danger" style="margin-bottom: 10px;"plain>退出登录</el-button>
    </aside>
    <main>
      <!-- main -->
      <RouterView />
    </main>
  </main>
</template>
