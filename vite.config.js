import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Aditya-54/', // Setting base path for GitHub Pages deployment. Wait, repository name is not explicitly given, assuming "Aditya-54.github.io" or similar. Actually, let's keep base as './' to ensure relative links work anywhere, or '/'. For gh-pages, it's usually '/<REPO-NAME>/'. Let's set it to '/' and the user can change it if deploying to a repo subdirectory. Let's just use './' so it works natively.
  build: {
    outDir: 'dist',
  }
})
