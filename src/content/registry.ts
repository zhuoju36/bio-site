import type { CompiledMarkdownDoc } from '@/types/markdown'
import type { Locale } from '@/i18n'

export type DocSection = 'guide' | 'developers'

export interface DocEntry {
  locale: Locale
  section: DocSection
  slug: string
  path: string
  doc: CompiledMarkdownDoc
}

const rawModules = import.meta.glob<CompiledMarkdownDoc>('./{en,zh}/{guide,developers}/*.md', {
  eager: true,
})

const entries: DocEntry[] = []

for (const [filePath, mod] of Object.entries(rawModules)) {
  const match = /^\.\/(en|zh)\/(guide|developers)\/([^/]+)\.md$/.exec(filePath)
  if (!match) continue
  const locale = match[1] as Locale
  const section = match[2] as DocSection
  const slug = match[3] as string
  entries.push({
    locale,
    section,
    slug,
    path: `/${locale}/${section}/${slug}`,
    doc: mod,
  })
}

entries.sort((a, b) => a.doc.frontmatter.order - b.doc.frontmatter.order)

export function getSectionDocs(locale: Locale, section: DocSection): DocEntry[] {
  return entries.filter((e) => e.locale === locale && e.section === section)
}

export function resolveDoc(
  locale: Locale,
  section: DocSection,
  slug: string,
): { entry: DocEntry; isFallback: boolean; fallbackLocale: Locale } | null {
  const exact = entries.find(
    (e) => e.locale === locale && e.section === section && e.slug === slug,
  )
  if (exact) {
    return { entry: exact, isFallback: false, fallbackLocale: locale }
  }
  const otherLocale: Locale = locale === 'zh' ? 'en' : 'zh'
  const fallback = entries.find(
    (e) => e.locale === otherLocale && e.section === section && e.slug === slug,
  )
  if (fallback) {
    return { entry: fallback, isFallback: true, fallbackLocale: otherLocale }
  }
  return null
}

export function getPrevNextDocs(
  locale: Locale,
  section: DocSection,
  slug: string,
): { prev: DocEntry | null; next: DocEntry | null } {
  const list = getSectionDocs(locale, section)
  const idx = list.findIndex((e) => e.slug === slug)
  if (idx === -1) return { prev: null, next: null }
  return {
    prev: idx > 0 ? (list[idx - 1] ?? null) : null,
    next: idx < list.length - 1 ? (list[idx + 1] ?? null) : null,
  }
}
