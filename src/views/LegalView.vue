<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.legal.title,
  description: () => msg.value.legal.subtitle,
})

const repoDocs = [
  { name: 'DISCLAIMER.md', url: 'https://github.com/zhuoju36/bio/blob/main/DISCLAIMER.md' },
  { name: 'LICENSE (MIT / Apache-2.0)', url: 'https://github.com/zhuoju36/bio/blob/main/LICENSE' },
  { name: 'THIRD_PARTY_LICENSES.md', url: 'https://github.com/zhuoju36/bio/blob/main/THIRD_PARTY_LICENSES.md' },
  { name: 'PRIVACY.md', url: 'https://github.com/zhuoju36/bio/blob/main/PRIVACY.md' },
  { name: 'SECURITY.md', url: 'https://github.com/zhuoju36/bio/blob/main/SECURITY.md' },
]
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="eyebrow">{{ msg.legal.eyebrow }}</div>
        <h1>{{ msg.legal.title }}</h1>
        <p class="subtitle">{{ msg.legal.subtitle }}</p>
      </header>

      <div class="legal-stack">
        <section class="legal-card legal-card--warn">
          <h2>{{ msg.legal.disclaimerTitle }}</h2>
          <ul>
            <li v-for="point in msg.legal.disclaimerPoints" :key="point">{{ point }}</li>
          </ul>
        </section>

        <section class="legal-card">
          <h2>{{ msg.legal.licenseTitle }}</h2>
          <p>{{ msg.legal.licenseBody }}</p>
          <p class="muted">{{ msg.legal.thirdPartyNote }}</p>
        </section>

        <section class="legal-card">
          <h2>{{ msg.legal.privacyTitle }}</h2>
          <ul>
            <li v-for="point in msg.legal.privacyPoints" :key="point">{{ point }}</li>
          </ul>
        </section>

        <section class="legal-card">
          <h2>{{ msg.legal.repoLinksTitle }}</h2>
          <div class="links-row">
            <a
              v-for="doc in repoDocs"
              :key="doc.name"
              :href="doc.url"
              target="_blank"
              rel="noreferrer"
              class="bio-btn bio-btn--sm"
            >
              {{ doc.name }}
              <ExternalLink :size="13" />
            </a>
          </div>
        </section>
      </div>
    </div>
  </SiteLayout>
</template>

<style scoped>
.page-wrap {
  padding-top: var(--space-7);
  padding-bottom: var(--space-8);
  max-width: 880px;
}

.page-head {
  padding-bottom: var(--space-5);
  border-bottom: 1px solid var(--bio-line);
  margin-bottom: var(--space-6);
}

.eyebrow {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--bio-accent);
  margin-bottom: 8px;
}

.page-head h1 {
  margin: 0 0 10px;
  font-size: var(--text-h1);
  line-height: 1.25;
}

.subtitle {
  margin: 0;
  color: var(--bio-text-dim);
}

.legal-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.legal-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 20px 22px;
}

.legal-card--warn {
  border-left: 4px solid var(--bio-warn);
  background-color: var(--bio-warn-bg);
}

.legal-card h2 {
  margin: 0 0 10px;
  font-size: var(--text-h3);
}

.legal-card p,
.legal-card li {
  font-size: var(--text-sm);
  line-height: 1.7;
}

.legal-card ul {
  margin: 0;
  padding-left: 1.3rem;
}

.muted {
  color: var(--bio-text-dim);
  margin-bottom: 0;
}

.links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
