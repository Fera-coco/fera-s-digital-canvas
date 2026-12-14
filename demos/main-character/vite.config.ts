import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/demos/main-character/',
  plugins: [react(), tailwindcss()],
  build: {assetsInlineLimit: 0, target: 'es2020'},
})
