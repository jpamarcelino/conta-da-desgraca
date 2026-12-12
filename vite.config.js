import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' → funciona em qualquer alojamento estático (GitHub Pages, Netlify, Cloudflare…)
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
