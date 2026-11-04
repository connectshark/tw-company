import { fileURLToPath } from 'url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import VueDevTools from 'vite-plugin-vue-devtools'
import VueRouter from 'vue-router/vite'
import tailwindcss from '@tailwindcss/vite'
import Markdown from 'unplugin-vue-markdown/vite'

/** @type {import('vite').UserConfig} */
export default defineConfig({
  plugins: [
    VueRouter(),
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({ wrapperClasses: '' }),
    VueDevTools(),
    tailwindcss()
  ],
  server: {
    port: 8080
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})
