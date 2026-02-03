import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ mode, command }) => {
  // 加载环境变量
  const env = loadEnv(mode, __dirname, '')
  
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src')
      }
    },
    server: {
      open: true, // 启动自动打开浏览器
      port: 8081, // 前端本地端口（避开后端8080）
      proxy: {
        // 所有/api开头的请求自动代理
        '/api': {
          target: env.VITE_BASE_API, // 自动读环境变量地址
          changeOrigin: true, // 开启跨域代理
          // 🌟 关键：json-server没有/api前缀，需要rewrite；Spring Boot有/api前缀，不需要rewrite
          rewrite: (path) => mode === 'self' ? path.replace(/^\/api/, '') : path
        }
      }
    },
    build: {
      // 🌟 核心：打包后自动输出到Spring Boot的src/main/resources/static
      // 注意：修改为「你的Spring Boot项目名」，确保Vue和后端项目同级！
      outDir: path.resolve("../backend", "src/main/resources/static"),
      emptyOutDir: true, // 打包前清空旧文件
      sourcemap: false // 关闭生产sourcemap，减小包体积
    }
  }
})
