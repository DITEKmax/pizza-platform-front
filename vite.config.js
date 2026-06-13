import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * Конфигурация Vite (dev-сервер и сборка).
 * Алиас @ → /src, чтобы импорты были короткими: '@/components/...'.
 */
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': new URL('./src', import.meta.url).pathname,
    },
  },
  server: {
    port: 5173,
  },
})
