import type { InjectionKey } from 'vue'
import type { Locale } from '@/i18n'

export const SITE_ORIGIN = 'https://building-in-one.com'
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/shell-portal-frame.png`

export interface HeadSnapshot {
  lang: string
  title: string
  description: string
  canonicalUrl: string
  robots: string
  ogType: 'website' | 'article'
  ogLocale: 'zh_CN' | 'en_US'
  ogImage: string
  hreflangs: Array<{ hreflang: string; href: string }>
  jsonLd?: Record<string, unknown>
}

export interface HeadCollector {
  current?: HeadSnapshot
}

export const HEAD_COLLECTOR_KEY: InjectionKey<HeadCollector> = Symbol('bio-head-collector')

export function normalizeCanonicalPath(rawPath: string): string {
  const pathOnly = rawPath.split(/[?#]/)[0] || '/'
  if (pathOnly === '/' || pathOnly === '/en' || pathOnly === '/en/') return '/en/'
  if (pathOnly === '/zh' || pathOnly === '/zh/') return '/zh/'
  return pathOnly.length > 1 && pathOnly.endsWith('/') ? pathOnly.slice(0, -1) : pathOnly
}

export function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

export function buildHeadHtml(head: HeadSnapshot): string {
  const lines: string[] = [
    `<title>${escapeHtmlAttr(head.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(head.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(head.robots)}" />`,
    `<link rel="canonical" href="${escapeHtmlAttr(head.canonicalUrl)}" />`,
  ]

  for (const alt of head.hreflangs) {
    lines.push(
      `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`,
    )
  }

  lines.push(
    `<meta property="og:site_name" content="BiO — Building in One" />`,
    `<meta property="og:type" content="${head.ogType}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(head.title)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(head.description)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(head.canonicalUrl)}" />`,
    `<meta property="og:locale" content="${head.ogLocale}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(head.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(head.ogImage)}" />`,
  )

  if (head.jsonLd) {
    lines.push(
      `<script type="application/ld+json" data-bio-jsonld="1">${serializeJsonLd(head.jsonLd)}</script>`,
    )
  }

  return lines.join('\n    ')
}

export function buildSiteJsonLd(locale: Locale, description: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'BiO — Building in One',
        url: `${SITE_ORIGIN}/${locale}/`,
        inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
        description,
      },
      {
        '@type': 'SoftwareApplication',
        name: 'BiO — Building in One',
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Windows, macOS, Linux, Web',
        license: 'https://opensource.org/licenses/MIT',
        url: `${SITE_ORIGIN}/${locale}/`,
        downloadUrl: 'https://www.npmjs.com/package/@building-in-one/bio',
        codeRepository: 'https://github.com/zhuoju36/bio',
        description,
      },
    ],
  }
}

export function buildArticleJsonLd(opts: {
  title: string
  description: string
  url: string
  locale: Locale
  dateModified?: string
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    inLanguage: opts.locale === 'zh' ? 'zh-CN' : 'en',
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
    publisher: {
      '@type': 'Organization',
      name: 'BiO — Building in One',
      url: SITE_ORIGIN,
    },
  }
}
