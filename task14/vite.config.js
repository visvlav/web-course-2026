import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // имитируем браузер (document, localStorage) для тестов компонентов
    environment: 'jsdom',
    // файл, который выполняется перед каждым тестовым файлом
    setupFiles: './src/setupTests.js',
  },
})
