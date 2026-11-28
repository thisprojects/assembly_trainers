import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // the trainers are git submodules in this repo: make their imports resolve to this project's single copy of each
  // dependency (two copies of React would break hooks)
  resolve: { dedupe: ['react', 'react-dom', '@codemirror/language', '@codemirror/state', '@codemirror/view', '@uiw/react-codemirror'] },
  // source maps only for the end-to-end coverage run, so the shipped build has none
  build: { sourcemap: !!process.env.E2E_COVERAGE },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{js,jsx}'],
    globals: true,
    setupFiles: './src/test/setup.js',
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      all: true,
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/test/**', 'src/**/*.test.{js,jsx}'],
    },
  },
})
