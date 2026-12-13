import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 3001,
    strictPort: true,
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
    },
    proxy: {
      '/api': 'http://127.0.0.1:4242',
      '/create-checkout-session': 'http://127.0.0.1:4242',
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 3001,
    strictPort: true,
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
    },
    proxy: {
      '/api': 'http://127.0.0.1:4242',
      '/create-checkout-session': 'http://127.0.0.1:4242',
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
