import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: true,
    open: true,
  },
  plugins: [react()],
  base: "/kotoribako-chatpalette/",
})
