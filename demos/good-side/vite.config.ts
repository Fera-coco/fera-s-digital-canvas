import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/demos/good-side/',
  plugins: [react()],
  build: {assetsInlineLimit: 0, target: 'es2020'},
})
