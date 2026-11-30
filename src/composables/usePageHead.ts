import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { getMessages, switchLocalePath, type Locale } from '@/i18n'

interface PageHeadOptions {
  locale: () => Locale
  title: () => string | undefined
  description?: () => string | undefined
}

function setMetaTag(name: string, content: string): void {
  if (typeof document === 'undefined') return
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setHreflangLink(hreflang: string, href: string): void {
  if (typeof document === 'undefined') return
  let el = document.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][hreflang="${hreflang}"]`,
  )
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'alternate')
    el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function usePageHead(options: PageHeadOptions): void {
  const route = useRoute()

  watchEffect(() => {
    if (typeof document === 'undefined') return
    const locale = options.locale()
    const msg = getMessages(locale)
    const rawTitle = options.title()
    const fullTitle = rawTitle ? `${rawTitle} | ${msg.meta.siteTitle}` : msg.meta.defaultTitle
    const desc = options.description?.() || msg.meta.defaultDescription

    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    document.title = fullTitle
    setMetaTag('description', desc)

    const origin = window.location.origin
    setHreflangLink('en', origin + switchLocalePath(route.fullPath, 'en'))
    setHreflangLink('zh-Hans', origin + switchLocalePath(route.fullPath, 'zh'))
    setHreflangLink('x-default', origin + switchLocalePath(route.fullPath, 'en'))
  })
}
