import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Rutas relativas: el sitio funciona en GitHub Pages bajo /<repo>/ sin configurar nada más
  base: './',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
