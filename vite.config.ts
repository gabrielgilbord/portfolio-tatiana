import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// BASE_PATH: carpeta donde se publica la web. En GitHub Pages lo pone el flujo
// de publicación (por ejemplo /portfolio/). En local y en un dominio propio es /.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [vue()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { target: 'es2022', cssCodeSplit: true },
})
