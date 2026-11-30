<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { getSectionDocs, type DocEntry, type DocSection } from '@/content/registry'
import { useUiStore } from '@/stores/ui'
import type { TocHeading } from '@/types/markdown'

const props = defineProps<{
  locale: Locale
  section: DocSection
  toc: TocHeading[]
  prev: DocEntry | null
  next: DocEntry | null
}>()

const route = useRoute()
const ui = useUiStore()

const msg = computed(() => getMessages(props.locale))
const guideDocs = computed(() => getSectionDocs(props.locale, 'guide'))
const devDocs = computed(() => getSectionDocs(props.locale, 'developers'))

function isCurrent(path: string): boolean {
  return route.path === path
}
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="docs-mobile-bar">
      <div class="bio-container mobile-bar-inner">
        <button
          type="button"
          class="bio-btn bio-btn--sm"
          :aria-expanded="ui.docsDrawerOpen"
          @click="ui.docsDrawerOpen = !ui.docsDrawerOpen"
        >
          <X v-if="ui.docsDrawerOpen" :size="14" />
          <Menu v-else :size="14" />
          <span>{{ ui.docsDrawerOpen ? msg.docs.closeMenu : msg.docs.openMenu }}</span>
        </button>
      </div>
    </div>

    <div class="bio-container docs-shell">
      <!-- Left Sidebar -->
      <aside class="docs-sidebar" :class="{ 'is-open': ui.docsDrawerOpen }">
        <nav aria-label="Documentation sidebar">
          <div class="sidebar-group">
            <div class="sidebar-heading">{{ msg.docs.userSectionTitle }}</div>
            <RouterLink
              v-for="item in guideDocs"
              :key="item.path"
              :to="item.path"
              class="sidebar-link"
              :class="{ 'is-active': isCurrent(item.path) }"
              @click="ui.docsDrawerOpen = false"
            >
              {{ item.doc.frontmatter.title }}
            </RouterLink>
          </div>

          <div class="sidebar-group">
            <div class="sidebar-heading">{{ msg.docs.devSectionTitle }}</div>
            <RouterLink
              v-for="item in devDocs"
              :key="item.path"
              :to="item.path"
              class="sidebar-link"
              :class="{ 'is-active': isCurrent(item.path) }"
              @click="ui.docsDrawerOpen = false"
            >
              {{ item.doc.frontmatter.title }}
            </RouterLink>
          </div>
        </nav>
      </aside>

      <!-- Main Prose Content -->
      <article class="docs-content">
        <slot />

        <nav v-if="prev || next" class="docs-pager" aria-label="Page navigation">
          <RouterLink v-if="prev" :to="prev.path" class="pager-card pager-prev">
            <span class="pager-dir">
              <ChevronLeft :size="14" />
              {{ msg.docs.prevPage }}
            </span>
            <span class="pager-title">{{ prev.doc.frontmatter.title }}</span>
          </RouterLink>
          <span v-else />

          <RouterLink v-if="next" :to="next.path" class="pager-card pager-next">
            <span class="pager-dir">
              {{ msg.docs.nextPage }}
              <ChevronRight :size="14" />
            </span>
            <span class="pager-title">{{ next.doc.frontmatter.title }}</span>
          </RouterLink>
        </nav>
      </article>

      <!-- Right On-This-Page TOC -->
      <aside v-if="toc.length" class="docs-toc" aria-label="Table of contents">
        <div class="toc-sticky">
          <div class="toc-heading">{{ msg.docs.onThisPage }}</div>
          <ul class="toc-list">
            <li
              v-for="heading in toc"
              :key="heading.id"
              class="toc-item"
              :class="{ 'is-sub': heading.level === 3 }"
            >
              <a :href="`#${heading.id}`" class="toc-link">{{ heading.text }}</a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </SiteLayout>
</template>

<style scoped>
.docs-mobile-bar {
  display: none;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
}

.mobile-bar-inner {
  padding-top: 8px;
  padding-bottom: 8px;
}

.docs-shell {
  display: grid;
  grid-template-columns: var(--sidebar-width) minmax(0, 1fr) var(--toc-width);
  gap: var(--space-6);
  padding-top: var(--space-6);
  padding-bottom: var(--space-8);
  align-items: start;
}

.docs-sidebar {
  position: sticky;
  top: calc(var(--header-height) + var(--space-5));
  max-height: calc(100vh - var(--header-height) - var(--space-6));
  overflow-y: auto;
  padding-right: var(--space-3);
  border-right: 1px solid var(--bio-line);
}

.sidebar-group + .sidebar-group {
  margin-top: var(--space-5);
  padding-top: var(--space-4);
  border-top: 1px solid var(--bio-line);
}

.sidebar-heading {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--bio-muted);
  margin-bottom: var(--space-2);
  padding: 0 10px;
}

.sidebar-link {
  display: block;
  padding: 7px 10px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  text-decoration: none;
  margin-bottom: 2px;
  transition: background-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}

.sidebar-link:hover {
  background-color: var(--bio-surface);
  color: var(--bio-text);
  text-decoration: none;
}

.sidebar-link.is-active {
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
  font-weight: 600;
}

.docs-content {
  min-width: 0;
  max-width: var(--prose-max);
  width: 100%;
}

.docs-pager {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--bio-line);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
}

.pager-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 14px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-panel);
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out;
}

.pager-card:hover {
  border-color: var(--bio-accent);
  text-decoration: none;
}

.pager-next {
  text-align: right;
  align-items: flex-end;
}

.pager-dir {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.pager-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-text);
}

.docs-toc {
  position: sticky;
  top: calc(var(--header-height) + var(--space-5));
}

.toc-heading {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--bio-muted);
  margin-bottom: var(--space-2);
}

.toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-left: 1px solid var(--bio-line);
}

.toc-item {
  margin: 0;
}

.toc-link {
  display: block;
  padding: 4px 0 4px 12px;
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
  line-height: 1.45;
}

.toc-item.is-sub .toc-link {
  padding-left: 22px;
  color: var(--bio-muted);
}

.toc-link:hover {
  color: var(--bio-accent);
  text-decoration: none;
}

@media (max-width: 1199px) {
  .docs-shell {
    grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
  }

  .docs-toc {
    display: none;
  }
}

@media (max-width: 767px) {
  .docs-mobile-bar {
    display: block;
  }

  .docs-shell {
    grid-template-columns: minmax(0, 1fr);
    padding-top: var(--space-4);
  }

  .docs-sidebar {
    display: none;
    position: static;
    max-height: none;
    border-right: none;
    border-bottom: 1px solid var(--bio-line);
    padding-right: 0;
    padding-bottom: var(--space-4);
    margin-bottom: var(--space-4);
  }

  .docs-sidebar.is-open {
    display: block;
  }

  .docs-pager {
    grid-template-columns: 1fr;
  }
}
</style>
