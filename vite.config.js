import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom', // a simulated browser
    setupFiles: './src/test/setup.js',
    restoreMocks: true,
    env: { VITE_API_URL: 'http://api.test' },
  },
})
