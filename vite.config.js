import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves a project site from /<repo-name>/, so assets need
// that prefix. The deploy workflow sets VITE_BASE to "/<repo-name>/".
// Locally (npm run dev / preview) VITE_BASE is unset, so base stays "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
