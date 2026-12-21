import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
  build: {
    // Smart TV browsers are often years old: compile the JavaScript down for them.
    target: ['chrome79', 'safari13', 'firefox78', 'edge79'],
    // Keep the main stylesheet exactly as before (old TVs get their own copy, see scripts/legacy-css.mjs)
    cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'],
  },
})