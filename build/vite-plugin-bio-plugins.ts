import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const VIRTUAL_ID = 'virtual:bio-plugins'
const RESOLVED_VIRTUAL_ID = `\0${VIRTUAL_ID}`

export function bioPluginsCatalogPlugin(): Plugin {
  const catalogPath = path.resolve(process.cwd(), 'public/plugins.json')

  return {
    name: 'bio-plugins-catalog',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID
      return null
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null
      this.addWatchFile(catalogPath)
      const raw = fs.readFileSync(catalogPath, 'utf-8')
      return `export default ${raw};`
    },
  }
}
