import { createApp as createClientApp, createSSRApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { createBioRouter } from './router'
import { useUiStore } from './stores/ui'

export function createBioApp(options: { ssr?: boolean; hydrate?: boolean } = {}) {
  const ssr = options.ssr ?? false
  const hydrate = options.hydrate ?? false
  const app = ssr || hydrate ? createSSRApp(App) : createClientApp(App)
  const pinia = createPinia()
  const router = createBioRouter(ssr)

  app.use(pinia)
  useUiStore(pinia)
  app.use(router)

  return { app, router, pinia }
}
