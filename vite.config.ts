import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      // json-server ghi vào db.json mỗi khi thêm, sửa, xóa.
      // Không theo dõi file này để Vite không tải lại trang giữa chừng.
      ignored: ['**/server/**'],
    },
  },
})
