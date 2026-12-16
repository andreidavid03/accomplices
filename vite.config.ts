import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Relative paths, so the build works at any address (GitHub Pages serves it under /accomplices/).
  base: './',
  plugins: [react()],
  server: { port: 5183 },
  build: {
    rollupOptions: {
      output: { manualChunks: { react: ['react', 'react-dom'], cases: ['./src/cases/index.ts', './src/cases/registry.ts'] } },
    },
  },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
})
