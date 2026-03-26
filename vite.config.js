import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Este es el truco: hace que el frontend crea que el backend
      // está en el mismo puerto (5173) para que Safari no se queje.
      '/api': {
        target: 'http://localhost:6000', 
        changeOrigin: true,
        secure: false,
      }
    }
  }
})