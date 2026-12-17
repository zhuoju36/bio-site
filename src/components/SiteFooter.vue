<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getMessages, type Locale } from '@/i18n'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))
</script>

<template>
  <footer class="site-footer">
    <div class="bio-container footer-grid">
      <div class="footer-brand">
        <div class="footer-title">BiO — Building in One</div>
        <p class="footer-tagline">{{ msg.footer.tagline }}</p>
        <p class="footer-disclaimer">{{ msg.footer.disclaimer }}</p>
      </div>

      <div class="footer-col">
        <div class="col-head">{{ msg.footer.colDocs }}</div>
        <RouterLink :to="`/${locale}/guide/getting-started`">{{ msg.nav.guide }}</RouterLink>
        <RouterLink :to="`/${locale}/developers/architecture`">{{ msg.nav.developers }}</RouterLink>
        <RouterLink :to="`/${locale}/developers/quickstart-plugin`">
          {{ locale === 'zh' ? '编写第一个插件' : 'Quickstart Plugin' }}
        </RouterLink>
      </div>

      <div class="footer-col">
        <div class="col-head">{{ msg.footer.colResources }}</div>
        <RouterLink :to="`/${locale}/download`">{{ msg.nav.download }}</RouterLink>
        <RouterLink :to="`/${locale}/suites`">{{ msg.nav.suites }}</RouterLink>
        <RouterLink :to="`/${locale}/plugins`">{{ msg.nav.plugins }}</RouterLink>
        <a href="https://www.npmjs.com/org/building-in-one" target="_blank" rel="noreferrer">npm</a>
        <a href="https://github.com/zhuoju36/bio" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://github.com/zhuoju36/bio/issues" target="_blank" rel="noreferrer">Issues</a>
      </div>

      <div class="footer-col">
        <div class="col-head">{{ msg.footer.colCompliance }}</div>
        <RouterLink :to="`/${locale}/about`">{{ msg.nav.about }}</RouterLink>
        <RouterLink :to="`/${locale}/about#legal`">
          {{ locale === 'zh' ? '合规与免责' : 'Legal & Disclaimer' }}
        </RouterLink>
        <a
          href="https://github.com/zhuoju36/bio/blob/main/DISCLAIMER.md"
          target="_blank"
          rel="noreferrer"
        >
          DISCLAIMER.md
        </a>
        <a
          href="https://github.com/zhuoju36/bio/blob/main/PRIVACY.md"
          target="_blank"
          rel="noreferrer"
        >
          PRIVACY.md
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="bio-container bottom-inner">
        <span>{{ msg.footer.copyright }}</span>
        <span>BiO · Building in One</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: auto;
  border-top: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  color: var(--bio-text-dim);
  font-size: var(--text-sm);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--space-6);
  padding-top: var(--space-7);
  padding-bottom: var(--space-6);
}

.footer-title {
  font-size: var(--text-body);
  font-weight: 600;
  color: var(--bio-text);
  margin-bottom: var(--space-2);
}

.footer-tagline {
  margin: 0 0 var(--space-3);
  color: var(--bio-text-dim);
}

.footer-disclaimer {
  margin: 0;
  padding: 10px 12px;
  border-left: 3px solid var(--bio-warn);
  background-color: var(--bio-warn-bg);
  color: var(--bio-text);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  font-size: var(--text-xs);
  line-height: 1.55;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.col-head {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--bio-muted);
  margin-bottom: 4px;
}

.footer-col a {
  color: var(--bio-text-dim);
}

.footer-col a:hover {
  color: var(--bio-accent);
}

.footer-bottom {
  border-top: 1px solid var(--bio-line);
  padding: 14px 0;
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.bottom-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 560px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
