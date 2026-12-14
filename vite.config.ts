import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { bioMarkdownPlugin } from './build/vite-plugin-bio-markdown.ts'
import { bioPluginsCatalogPlugin } from './build/vite-plugin-bio-plugins.ts'

export default defineConfig({
  plugins: [
    bioMarkdownPlugin(),
    bioPluginsCatalogPlugin(),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
