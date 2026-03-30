import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to './' for GitHub Pages compatibility with HashRouter.
// If your repo is at username.github.io/repo-name, change to: base: '/repo-name/'
export default defineConfig({
  plugins: [react()],
  base: '/formula-reaction-time/',
})
