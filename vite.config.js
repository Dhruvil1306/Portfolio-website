import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: for GitHub Pages, set `base` to '/<your-repo-name>/'.
// If your repo is named <username>.github.io, change it to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
