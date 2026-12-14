import './styles/tokens.css'
import './styles/base.css'
import './styles/prose.css'

import { createBioApp } from './app'

const mountEl = document.getElementById('app')
const isSsg = mountEl?.getAttribute('data-ssg') === '1'
const { app, router } = createBioApp({ ssr: false, hydrate: isSsg })

void router.isReady().then(() => {
  app.mount('#app')
})
