import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // A production build without the API address would produce a site whose every
  // request fails, so stop the build instead.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (command === 'build' && !env.VITE_API_URL) {
    throw new Error('VITE_API_URL must be set to build the app (see .env.example)')
  }

  return {
    plugins: [react()],
    test: {
      environment: 'jsdom', // a simulated browser
      setupFiles: './src/test/setup.js',
      restoreMocks: true,
      env: { VITE_API_URL: 'http://api.test' },
    },
  }
})
