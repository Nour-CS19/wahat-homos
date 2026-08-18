import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves the project from /wahat-homos/;
  // Vercel and local development serve it from the domain root.
  base: process.env.GITHUB_ACTIONS ? '/wahat-homos/' : '/',
})
