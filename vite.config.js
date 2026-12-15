import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  // Served from the lightvity.com custom domain root (see public/CNAME).
  base: '/',
  plugins: [react()],
  // One real HTML file per page, so GitHub Pages serves /medical/ directly (no SPA fallback needed).
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        medical: fileURLToPath(new URL('./medical/index.html', import.meta.url)),
      },
    },
  },
})
