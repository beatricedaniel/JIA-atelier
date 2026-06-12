import { defineConfig } from 'vite'

// Landing client-only — pas de framework, build statique dans dist/.
export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    target: 'es2018'
  }
})
