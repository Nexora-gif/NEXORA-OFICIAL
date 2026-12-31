import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Tres páginas: el sitio, la propuesta para clientes y el kit de ventas privado.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        propuesta: resolve(import.meta.dirname, 'propuesta/index.html'),
        kit: resolve(import.meta.dirname, 'kit/index.html'),
      },
    },
  },
})
