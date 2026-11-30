import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ThemeMode = 'dark' | 'light'

const THEME_STORAGE_KEY = 'bio-site.theme'

function readInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === 'dark' || saved === 'light') return saved
    } catch {
      // Ignore storage access errors
    }
  }
  return 'dark'
}

export function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', mode)
  document.documentElement.style.colorScheme = mode
}

export const useUiStore = defineStore('ui', () => {
  const theme = ref<ThemeMode>(readInitialTheme())
  const mobileNavOpen = ref(false)
  const docsDrawerOpen = ref(false)
  const disclaimerDismissed = ref(false)

  applyThemeToDocument(theme.value)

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
    toggleTheme,
    closeDrawers,
    dismissDisclaimer,
  }
})
