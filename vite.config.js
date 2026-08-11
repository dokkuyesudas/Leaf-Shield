import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 4000,
    strictPort: false,
    watch: {
      ignored: ['**/*.zip', '**/archive.zip', '**/node_modules/**']
    }
  }
})
