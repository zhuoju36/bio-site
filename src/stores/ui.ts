import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'bio-site.theme'

function readStoredTheme(): ThemeMode | null {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'dark' || saved === 'light') return saved
    } catch {
      // Ignore storage access errors
    }
  }
  return null
}

export function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', mode)
  document.documentElement.style.colorScheme = mode
}

export const useUiStore = defineStore('ui', () => {
  // Keep initial reactive state deterministic between SSR and initial client hydration.
  const theme = ref<ThemeMode>('dark')
  const mobileNavOpen = ref(false)
  const docsDrawerOpen = ref(false)
  const disclaimerDismissed = ref(false)

  function syncThemeFromStorage(): void {
    const saved = readStoredTheme()
    const resolved = saved ?? 'dark'
    theme.value = resolved
    applyThemeToDocument(resolved)
  }

  function toggleTheme(): void {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    applyThemeToDocument(theme.value)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, theme.value)
      } catch {
        // Ignore storage access errors
      }
    }
  }

  function closeDrawers(): void {
    mobileNavOpen.value = false
    docsDrawerOpen.value = false
  }

  function dismissDisclaimer(): void {
    disclaimerDismissed.value = true
  }

  return {
    theme,
    mobileNavOpen,
    docsDrawerOpen,
    disclaimerDismissed,
    syncThemeFromStorage,
    toggleTheme,
    closeDrawers,
    dismissDisclaimer,
  }
})
