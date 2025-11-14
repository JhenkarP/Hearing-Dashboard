import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ✅ Vite plugin for Tailwind v4.1
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
