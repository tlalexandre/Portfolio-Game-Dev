import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Honour the PORT env var (used by the Claude preview runner's autoPort) so a
  // preview server can run alongside a manually-started one on 5173.
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
})
