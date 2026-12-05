import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// `vite build --mode pages` builds for GitHub Pages, served from /freelancer/.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/freelancer/' : '/',
  plugins: [react()],
  build: {
    // The lazy 3D chunk (three + R3F + postprocessing) is ~1 MB raw / ~260 KB gzip, within budget.
    chunkSizeWarningLimit: 1100,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
}))
