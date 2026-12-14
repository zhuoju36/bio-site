<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { AlertTriangle } from 'lucide-vue-next'
import DocsLayout from '@/layouts/DocsLayout.vue'
import { getPrevNextDocs, resolveDoc, type DocSection } from '@/content/registry'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'
import { buildArticleJsonLd } from '@/seo/siteMeta'

const props = defineProps<{
  locale: Locale
  section: DocSection
  slug: string
}>()

const router = useRouter()
const msg = computed(() => getMessages(props.locale))

const resolved = computed(() => resolveDoc(props.locale, props.section, props.slug))
const pager = computed(() => getPrevNextDocs(props.locale, props.section, props.slug))
const proseRef = ref<HTMLElement | null>(null)

usePageHead({
  locale: () => props.locale,
  title: () => resolved.value?.entry.doc.frontmatter.title ?? msg.value.notFound.title,
  description: () => resolved.value?.entry.doc.frontmatter.description,
  ogType: () => (resolved.value ? 'article' : 'website'),
  robots: () => (resolved.value ? undefined : 'noindex, follow'),
  jsonLd: (canonicalUrl) => {
    const doc = resolved.value?.entry.doc
    if (!doc) return undefined
    return buildArticleJsonLd({
      title: doc.frontmatter.title,
      description: doc.frontmatter.description,
      url: canonicalUrl,
      locale: props.locale,
      dateModified: doc.frontmatter.updated,
    })
  },
})

async function handleProseClick(event: MouseEvent): Promise<void> {
  const target = event.target as HTMLElement | null
  if (!target) return

  // Copy code button handler
  const copyBtn = target.closest<HTMLButtonElement>('button.bio-code-copy')
  if (copyBtn) {
    const wrap = copyBtn.closest('.bio-code-wrap')
    const codeText = wrap?.querySelector('pre code')?.textContent ?? ''
    if (codeText && typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(codeText)
      copyBtn.textContent = msg.value.docs.copiedCode
      window.setTimeout(() => {
        copyBtn.textContent = msg.value.docs.copyCode
      }, 1500)
    }
    return
  }

  // Intercept internal SPA links inside rendered Markdown
  const anchor = target.closest<HTMLAnchorElement>('a[href]')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
    return
  }
  event.preventDefault()
  await router.push(href)
}
</script>

<template>
  <DocsLayout
    :locale="locale"
    :section="section"
    :toc="resolved?.entry.doc.toc ?? []"
    :prev="pager.prev"
    :next="pager.next"
  >
    <template v-if="resolved">
      <div v-if="resolved.isFallback" class="fallback-banner">
        <AlertTriangle :size="16" />
        <div>
          <strong>{{ msg.docs.missingTranslationTitle }}</strong>
          <span> — {{ msg.docs.missingTranslationBody }} </span>
          <RouterLink :to="`/${resolved.fallbackLocale}/${section}/${slug}`">
            {{ msg.docs.missingTranslationLink }}
          </RouterLink>
        </div>
      </div>

      <div
        v-if="resolved.entry.doc.frontmatter.updated"
        class="doc-meta tabular-nums"
      >
        {{ msg.docs.updatedLabel }}: {{ resolved.entry.doc.frontmatter.updated }}
      </div>

      <div
        ref="proseRef"
        class="bio-prose"
        v-html="resolved.entry.doc.html"
        @click="handleProseClick"
      />
    </template>

    <div v-else class="not-found-doc">
      <h1>{{ msg.notFound.code }} — {{ msg.notFound.title }}</h1>
      <p>{{ msg.notFound.description }}</p>
      <RouterLink :to="`/${locale}/`" class="bio-btn bio-btn--primary">
        {{ msg.notFound.backHome }}
      </RouterLink>
    </div>
  </DocsLayout>
</template>

<style scoped>
.fallback-banner {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  margin-bottom: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid color-mix(in srgb, var(--bio-warn) 40%, transparent);
  background-color: var(--bio-warn-bg);
  color: var(--bio-text);
  font-size: var(--text-sm);
}

.doc-meta {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  margin-bottom: var(--space-3);
}

.not-found-doc {
  padding: var(--space-6) 0;
}
</style>
