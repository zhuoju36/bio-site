<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Sun, X, Languages, Github } from 'lucide-vue-next'
import { getMessages, persistLocale, switchLocalePath, type Locale } from '@/i18n'
import { useUiStore } from '@/stores/ui'

const props = defineProps<{
  locale: Locale
}>()

const route = useRoute()
const ui = useUiStore()

const msg = computed(() => getMessages(props.locale))
const otherLocale = computed<Locale>(() => (props.locale === 'zh' ? 'en' : 'zh'))
const switchHref = computed(() => switchLocalePath(route.fullPath, otherLocale.value))

const navItems = computed(() => [
  { to: `/${props.locale}/download`, label: msg.value.nav.download, match: '/download' },
  { to: `/${props.locale}/suites`, label: msg.value.nav.suites, match: '/suites' },
  { to: `/${props.locale}/plugins`, label: msg.value.nav.plugins, match: '/plugins' },
  { to: `/${props.locale}/guide/getting-started`, label: msg.value.nav.guide, match: '/guide' },
  {
    to: `/${props.locale}/developers/architecture`,
    label: msg.value.nav.developers,
    match: '/developers',
  },
  { to: `/${props.locale}/about`, label: msg.value.nav.about, match: '/about' },
])

function isActive(matchPrefix: string): boolean {
  return route.path.startsWith(`/${props.locale}${matchPrefix}`)
}

function handleSwitchLang(): void {
  persistLocale(otherLocale.value)
  ui.closeDrawers()
}
</script>

<template>
  <header class="site-header">
    <div class="bio-container header-inner">
      <RouterLink :to="`/${locale}/`" class="brand" @click="ui.closeDrawers()">
        <svg
          class="brand-mark"
          width="28"
          height="28"
          viewBox="-40 -40 80 80"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 3.03 -28.84 A 29 29 0 0 1 28.37 6.03 L 13.47 0.94"
            stroke="var(--bio-accent)"
            stroke-width="9.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M 3.03 -28.84 A 29 29 0 0 1 28.37 6.03 L 13.47 0.94"
            transform="rotate(120)"
            stroke="var(--bio-text)"
            stroke-width="9.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M 3.03 -28.84 A 29 29 0 0 1 28.37 6.03 L 13.47 0.94"
            transform="rotate(240)"
            stroke="var(--bio-text)"
            stroke-width="9.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <span class="brand-name">BiO</span>
        <span class="brand-tag">Building in One</span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="Main navigation">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isActive(item.match) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink
          :to="switchHref"
          class="icon-btn lang-btn"
          :aria-label="msg.nav.switchLangLabel"
          @click="handleSwitchLang"
        >
          <Languages :size="15" />
          <span>{{ msg.nav.switchLangLabel }}</span>
        </RouterLink>

        <button
          type="button"
          class="icon-btn"
          :aria-label="ui.theme === 'dark' ? msg.nav.themeToLight : msg.nav.themeToDark"
          @click="ui.toggleTheme()"
        >
          <Sun v-if="ui.theme === 'dark'" :size="16" />
          <Moon v-else :size="16" />
        </button>

        <a
          href="https://github.com/zhuoju36/bio"
          target="_blank"
          rel="noreferrer"
          class="icon-btn github-link"
          :aria-label="msg.nav.github"
        >
          <Github :size="16" />
        </a>

        <button
          type="button"
          class="icon-btn mobile-toggle"
          :aria-label="ui.mobileNavOpen ? msg.nav.menuClose : msg.nav.menuOpen"
          :aria-expanded="ui.mobileNavOpen"
          @click="ui.mobileNavOpen = !ui.mobileNavOpen"
        >
          <X v-if="ui.mobileNavOpen" :size="18" />
          <Menu v-else :size="18" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div v-if="ui.mobileNavOpen" class="mobile-nav">
      <div class="bio-container mobile-nav-inner">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="mobile-nav-link"
          :class="{ 'is-active': isActive(item.match) }"
          @click="ui.closeDrawers()"
        >
          {{ item.label }}
        </RouterLink>
        <a
          href="https://github.com/zhuoju36/bio"
          target="_blank"
          rel="noreferrer"
          class="mobile-nav-link"
          @click="ui.closeDrawers()"
        >
          GitHub (zhuoju36/bio)
        </a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-height);
  background-color: var(--bio-bg);
  border-bottom: 1px solid var(--bio-line);
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--bio-text);
  font-weight: 600;
  text-decoration: none;
  flex-shrink: 0;
}

.brand:hover {
  text-decoration: none;
}

.brand-mark {
  display: block;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  overflow: visible;
}

.brand-name {
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.brand-tag {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  font-weight: 400;
  padding-left: 8px;
  border-left: 1px solid var(--bio-line);
  white-space: nowrap;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.nav-link {
  padding: 6px 10px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-text-dim);
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--dur-fast) ease-out, background-color var(--dur-fast) ease-out;
}

.nav-link:hover {
  color: var(--bio-text);
  background-color: var(--bio-surface);
  text-decoration: none;
}

.nav-link.is-active {
  color: var(--bio-accent);
  background-color: var(--bio-accent-dim);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 32px;
  padding: 0 9px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}

.icon-btn:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
  text-decoration: none;
}

.mobile-toggle {
  display: none;
}

.mobile-nav {
  display: none;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
}

.mobile-nav-inner {
  display: flex;
  flex-direction: column;
  padding-top: var(--space-3);
  padding-bottom: var(--space-3);
  gap: 4px;
}

.mobile-nav-link {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-text-dim);
}

.mobile-nav-link.is-active {
  color: var(--bio-accent);
  background-color: var(--bio-accent-dim);
}

@media (max-width: 1080px) {
  .brand-tag {
    display: none;
  }
}

@media (max-width: 880px) {
  .desktop-nav,
  .github-link {
    display: none;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .mobile-nav {
    display: block;
  }
}
</style>
