import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/demos/teak-and-thread/',
  plugins: [react()],
  build: {assetsInlineLimit: 0, target: 'es2020'},
})
