import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  // GitHub Pages serves this project from its repository subpath. Other hosts
  // (including local previews and root-domain deploys) serve it from /.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/GOKUL--PORTFOLIO/' : '/',
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000' },
  },
})
