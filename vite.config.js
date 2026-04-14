import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Aditya-5_dev/', 
  build: {
    outDir: 'dist',
  }
})
