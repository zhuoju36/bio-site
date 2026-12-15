/// <reference types="vite/client" />

declare module '*.md' {
  import type { CompiledMarkdownDoc, DocFrontmatter, TocHeading } from '@/types/markdown'

  export const frontmatter: DocFrontmatter
  export const toc: TocHeading[]
  export const html: string
  const doc: CompiledMarkdownDoc
  export default doc
}

declare module 'virtual:bio-plugins' {
  export interface PluginCatalogEntry {
    id: string
    packageName: string
    name: string
    nameEn?: string
    description: string
    descriptionEn?: string
    category: string
    profiles?: string[]
    suiteRole?: 'builtin' | 'addon' | 'universal'
    requiredSuites?: string[]
    recommendedPlugins?: string[]
    trustLevel?: string
    tags?: string[]
    highlights?: string[]
    highlightsEn?: string[]
    official?: boolean
    author?: string
    homepage?: string
    license?: string
  }

  export interface PluginCatalogPayload {
    schemaVersion?: number
    updatedAt?: string
    plugins?: PluginCatalogEntry[]
  }

  const payload: PluginCatalogPayload
  export default payload
}
