import { inject, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { getMessages, switchLocalePath, type Locale } from '@/i18n'
import {
  DEFAULT_OG_IMAGE,
  HEAD_COLLECTOR_KEY,
  SITE_ORIGIN,
  normalizeCanonicalPath,
  type HeadSnapshot,
} from '@/seo/siteMeta'

interface PageHeadOptions {
  locale: () => Locale
  title: () => string | undefined
  description?: () => string | undefined
  ogType?: () => 'website' | 'article'
  robots?: () => string | undefined
  jsonLd?: (canonicalUrl: string) => Record<string, unknown> | undefined
}

function setMetaByAttr(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLinkTag(selector: string, attrs: Record<string, string>): void {
  if (typeof document === 'undefined') return
  let el = document.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v)
  }
}

function syncJsonLd(jsonLd?: Record<string, unknown>): void {
  if (typeof document === 'undefined') return
  const existing = document.querySelector<HTMLScriptElement>('script[data-bio-jsonld="1"]')
  if (!jsonLd) {
    existing?.remove()
    return
  }
  const el = existing ?? document.createElement('script')
  el.type = 'application/ld+json'
  el.setAttribute('data-bio-jsonld', '1')
  el.textContent = JSON.stringify(jsonLd)
  if (!existing) {
    document.head.appendChild(el)
  }
}

function applyClientHead(head: HeadSnapshot): void {
  if (typeof document === 'undefined') return
  document.documentElement.lang = head.lang
  document.title = head.title
  setMetaByAttr('name', 'description', head.description)
  setMetaByAttr('name', 'robots', head.robots)
  setLinkTag('link[rel="canonical"]', { rel: 'canonical', href: head.canonicalUrl })

  for (const alt of head.hreflangs) {
    setLinkTag(`link[rel="alternate"][hreflang="${alt.hreflang}"]`, {
      rel: 'alternate',
      hreflang: alt.hreflang,
      href: alt.href,
    })
  }

  setMetaByAttr('property', 'og:site_name', 'BiO — Building in One')
  setMetaByAttr('property', 'og:type', head.ogType)
  setMetaByAttr('property', 'og:title', head.title)
  setMetaByAttr('property', 'og:description', head.description)
  setMetaByAttr('property', 'og:url', head.canonicalUrl)
  setMetaByAttr('property', 'og:locale', head.ogLocale)
  setMetaByAttr('property', 'og:image', head.ogImage)

  setMetaByAttr('name', 'twitter:card', 'summary_large_image')
  setMetaByAttr('name', 'twitter:title', head.title)
  setMetaByAttr('name', 'twitter:description', head.description)
  setMetaByAttr('name', 'twitter:image', head.ogImage)

  syncJsonLd(head.jsonLd)
}

export function usePageHead(options: PageHeadOptions): void {
  const route = useRoute()
  const collector = inject(HEAD_COLLECTOR_KEY, null)

  const computeHead = (): HeadSnapshot => {
    const locale = options.locale()
    const msg = getMessages(locale)
    const rawTitle = options.title()
    const fullTitle = rawTitle ? `${rawTitle} | ${msg.meta.siteTitle}` : msg.meta.defaultTitle
    const desc = options.description?.() || msg.meta.defaultDescription
    const canonicalPath = normalizeCanonicalPath(route.path)
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`
    const enPath = normalizeCanonicalPath(switchLocalePath(canonicalPath, 'en'))
    const zhPath = normalizeCanonicalPath(switchLocalePath(canonicalPath, 'zh'))

    return {
      lang: locale === 'zh' ? 'zh-CN' : 'en',
      title: fullTitle,
      description: desc,
      canonicalUrl,
      robots: options.robots?.() || 'index, follow',
      ogType: options.ogType?.() || 'website',
      ogLocale: locale === 'zh' ? 'zh_CN' : 'en_US',
      ogImage: DEFAULT_OG_IMAGE,
      hreflangs: [
        { hreflang: 'en', href: `${SITE_ORIGIN}${enPath}` },
        { hreflang: 'zh-Hans', href: `${SITE_ORIGIN}${zhPath}` },
        { hreflang: 'x-default', href: `${SITE_ORIGIN}${enPath}` },
      ],
      jsonLd: options.jsonLd?.(canonicalUrl),
    }
  }

  if (collector) {
    collector.current = computeHead()
  }

  watchEffect(() => {
    if (typeof document === 'undefined') return
    applyClientHead(computeHead())
  })
}
