import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],

  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:56600/',
        changeOrigin: true,
      }
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // 框架与路由单独成块，利用浏览器长期缓存。
          vendor: ['vue', 'vue-router'],
        },
        // 文件名中的 content hash 已随内容变化而变化，无需再拼接构建时间戳；
        // 时间戳只会让每次构建的文件名都不同，导致 CDN 与浏览器缓存全部失效。
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    }
  }
})
