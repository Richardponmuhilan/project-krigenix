import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs, so the build works from any path: GitHub Pages serves this repo at
  // /project-krigenix/, not at the domain root.
  base: './',
  plugins: [react(), tailwindcss()],
})
