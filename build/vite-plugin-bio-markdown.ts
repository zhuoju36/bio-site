import type { Plugin } from 'vite'
import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import Shiki from '@shikijs/markdown-it'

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

function parseFrontmatter(raw: string): { data: Record<string, string | number>; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) {
    return { data: {}, content: raw }
  }
  const yamlBlock = match[1] ?? ''
  const content = match[2] ?? ''
  const data: Record<string, string | number> = {}

  for (const line of yamlBlock.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const sep = trimmed.indexOf(':')
    if (sep === -1) continue
    const key = trimmed.slice(0, sep).trim()
    let val = trimmed.slice(sep + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
      data[key] = val
    } else if (/^\d+$/.test(val)) {
      data[key] = Number(val)
    } else {
      data[key] = val
    }
  }
  return { data, content }
}

function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function transformCallouts(html: string): string {
  return html.replace(
    /<blockquote>\s*<p>\[!(NOTE|TIP|WARNING|CAUTION)\]\s*([\s\S]*?)<\/blockquote>/gi,
    (_full, rawType: string, inner: string) => {
      const kind = rawType.toLowerCase()
      const label = rawType.toUpperCase()
      return `<div class="bio-callout bio-callout--${kind}"><div class="bio-callout-title">${label}</div><p>${inner}</div>`
    },
  )
}

function wrapTables(html: string): string {
  return html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>')
}

export async function bioMarkdownPlugin(): Promise<Plugin> {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: false,
  })

  md.use(anchor, {
    slugify: slugifyHeading,
    permalink: anchor.permalink.ariaHidden({
      placement: 'after',
      symbol: '#',
      class: 'header-anchor',
    }),
  })

  md.use(
    await Shiki({
      themes: {
        light: 'github-light-default',
        dark: 'github-dark-default',
      },
      defaultColor: false,
    }),
  )

  const defaultFence = md.renderer.rules.fence
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const lang = (token?.info || '').trim().split(/\s+/)[0] || 'text'
    const rendered = defaultFence ? defaultFence(tokens, idx, options, env, self) : ''
    return (
      `<div class="bio-code-wrap">` +
      `<div class="bio-code-header"><span>${md.utils.escapeHtml(lang)}</span>` +
      `<button type="button" class="bio-code-copy">Copy</button></div>` +
      `${rendered}</div>`
    )
  }

  return {
    name: 'bio-markdown',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md')) return null

      const { data, content } = parseFrontmatter(code)
      const tokens = md.parse(content, {})
      const toc: TocHeading[] = []
      const usedSlugs = new Map<string, number>()

      for (let i = 0; i < tokens.length; i++) {
        const tok = tokens[i]
        if (tok?.type === 'heading_open' && (tok.tag === 'h2' || tok.tag === 'h3')) {
          const inlineTok = tokens[i + 1]
          const rawText = inlineTok?.content?.trim() || ''
          if (!rawText) continue
          const base = slugifyHeading(rawText) || 'section'
          const count = usedSlugs.get(base) ?? 0
          usedSlugs.set(base, count + 1)
          const headingId = count === 0 ? base : `${base}-${count}`
          toc.push({
            id: headingId,
            text: rawText,
            level: tok.tag === 'h2' ? 2 : 3,
          })
        }
      }

      let html = md.render(content)
      html = transformCallouts(html)
      html = wrapTables(html)

      const frontmatter: DocFrontmatter = {
        title: String(data.title || 'Untitled'),
        description: String(data.description || ''),
        order: typeof data.order === 'number' ? data.order : 99,
        ...(data.updated ? { updated: String(data.updated) } : {}),
      }

      return {
        code: [
          `export const frontmatter = ${JSON.stringify(frontmatter)};`,
          `export const toc = ${JSON.stringify(toc)};`,
          `export const html = ${JSON.stringify(html)};`,
          `export default { frontmatter, toc, html };`,
        ].join('\n'),
        map: null,
      }
    },
  }
}
