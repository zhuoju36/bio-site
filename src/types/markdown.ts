export interface DocFrontmatter {
  title: string
  description: string
  order: number
  updated?: string
}

export interface TocHeading {
  id: string
  text: string
  level: 2 | 3
}

export interface CompiledMarkdownDoc {
  frontmatter: DocFrontmatter
  toc: TocHeading[]
  html: string
}
