import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   server: {
    host: true,        // <--- این خط: روی کل شبکه سرویس می‌ده
    port: 5173,
  },
})
