<script setup>
import { onMounted, ref } from 'vue'
import { getUserList } from './api/user'

const userList = ref([])
const loading = ref(false)
const error = ref('')
const env = ref(import.meta.env.VITE_ENV)
const baseApi = ref(import.meta.env.VITE_BASE_API)

onMounted(async () => {
  loading.value = true
  try {
    // 直接调用，请求地址由命令自动决定
    const res = await getUserList()
    userList.value = res
    console.log('用户列表：', res)
  } catch (err) {
    error.value = '请求失败：' + err.message
    console.error('请求错误：', err)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="app">
    <h1>Vue3 环境配置示例</h1>
    <div class="env-info">
      <p><strong>当前环境：</strong>{{ env }}</p>
      <p><strong>API地址：</strong>{{ baseApi }}</p>
    </div>
    
    <div class="api-test">
      <h2>API请求测试</h2>
      <button @click="onMounted" :disabled="loading">
        {{ loading ? '加载中...' : '获取用户列表' }}
      </button>
      
      <div v-if="error" class="error">
        {{ error }}
      </div>
      
      <div v-if="userList.length > 0" class="user-list">
        <h3>用户列表</h3>
        <ul>
          <li v-for="(user, index) in userList" :key="index">
            {{ user.name || `用户${index + 1}` }}
          </li>
        </ul>
      </div>
      
      <div v-else-if="!loading" class="empty">
        暂无数据
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

h1 {
  color: #333;
  text-align: center;
}

.env-info {
  background-color: #25cf9c;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.api-test {
  background-color: #115e24;
  padding: 2rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

button {
  background-color: #4CAF50;
  color: white;
  padding: 0.8rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  margin-bottom: 1rem;
}

button:hover {
  background-color: #45a049;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.error {
  background-color: #ffebee;
  color: #c62828;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.user-list {
  margin-top: 1rem;
}

.user-list ul {
  list-style-type: none;
  padding: 0;
}

.user-list li {
  padding: 0.5rem;
  border-bottom: 1px solid #d20c0c;
}

.empty {
  color: #666;
  padding: 2rem 0;
  text-align: center;
}
</style>
