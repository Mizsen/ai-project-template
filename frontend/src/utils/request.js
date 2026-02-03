import axios from 'axios'

// 创建axios实例，使用相对路径，由Vite代理转发
const service = axios.create({
  baseURL: '', // 使用相对路径，由Vite代理转发
  timeout: 5000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})

// 可选：请求拦截器（加token、请求头等）
service.interceptors.request.use(
  (config) => {
    // 例：从本地存储取token，加到请求头
    const token = localStorage.getItem('token') || ''
    if (token) config.headers.token = token
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 可选：响应拦截器（统一处理错误、返回值）
service.interceptors.response.use(
  (res) => {
    // 例：统一处理返回格式，只取data
    return res.data
  },
  (error) => {
    // 例：统一报错提示
    console.error('请求错误：', error.message)
    return Promise.reject(error)
  }
)

export default service