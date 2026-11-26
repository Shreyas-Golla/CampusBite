import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // The GitHub Pages project site is served from /CampusBite/.
  base: '/CampusBite/',
  plugins: [react()],
})
