/// <reference types="vite/client" />

declare module '*.md' {
  import type { CompiledMarkdownDoc, DocFrontmatter, TocHeading } from '@/types/markdown'

  export const frontmatter: DocFrontmatter
  export const toc: TocHeading[]
  export const html: string
  const doc: CompiledMarkdownDoc
  export default doc
}
