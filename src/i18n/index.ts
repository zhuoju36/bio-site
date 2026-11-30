import { en } from './en'
import { zh } from './zh'
import type { Locale, Messages } from './types'

export type { Locale, Messages }

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'zh']
const LANG_STORAGE_KEY = 'bio-site.lang'

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'zh'
}

export function getMessages(locale: Locale): Messages {
  return locale === 'zh' ? zh : en
}

export function detectPreferredLocale(): Locale {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
      if (isLocale(saved)) return saved
    } catch {
      // Ignore storage access errors
    }
    const navLang = (window.navigator.language || '').toLowerCase()
    if (navLang.startsWith('zh')) return 'zh'
  }
  return 'en'
}

export function persistLocale(locale: Locale): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, locale)
  } catch {
    // Ignore storage access errors
  }
}

export function switchLocalePath(fullPath: string, targetLocale: Locale): string {
  const match = /^\/(en|zh)(\/.*)?$/.exec(fullPath)
  if (match) {
    const rest = match[2] ?? '/'
    return `/${targetLocale}${rest === '/' ? '/' : rest}`
  }
  return `/${targetLocale}/`
}
