<script setup lang="ts">
import { computed } from 'vue'
import { ExternalLink, Github, Mail, MessageSquare, ShieldAlert, User } from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.about.title,
  description: () => msg.value.about.subtitle,
})

const coreRepos = computed(() => [
  {
    name: 'zhuoju36/bio',
    desc:
      props.locale === 'zh'
        ? 'BiO 平台主仓库（v0.1.1 · 48 个核心包 + @building-in-one/bio-server、5 套工作台 Profile、270+2 AI 工具）'
        : 'Main BiO platform monorepo (v0.1.1 · 48 packages + @building-in-one/bio-server, 5 profiles, 270+2 AI tools)',
    url: 'https://github.com/zhuoju36/bio',
  },
  {
    name: 'zhuoju36/geom-rs',
    desc:
      props.locale === 'zh'
        ? '净室 Rust NURBS/B-Rep/网格几何内核（v0.1.0 · 6 个已实现 + 3 个壳 crate、1,097 项测试、198/200 算例通过）'
        : 'Clean-room Rust NURBS/B-Rep/Mesh kernel (v0.1.0 · 6 implemented + 3 shell crates, 1,097 tests, 198/200 corpus)',
    url: 'https://github.com/zhuoju36/geom-rs',
  },
  {
    name: 'zhuoju36/fem-rs',
    desc:
      props.locale === 'zh'
        ? 'Rust 结构有限元求解内核（v0.1.1 · @building-in-one/fem-wasm 与多线程 femrs --sidecar，674 项测试通过）'
        : 'Deterministic Rust FEA kernel (v0.1.1 · @building-in-one/fem-wasm & multi-threaded femrs --sidecar, 674 passing tests)',
    url: 'https://github.com/zhuoju36/fem-rs',
  },
  {
    name: 'zhuoju36/draft-rs',
    desc:
      props.locale === 'zh'
        ? 'Rust 二维 DXF/DWG I/O 与平面几何内核（v0.1.1 · @building-in-one/draft-wasm，66 项测试、89.5% 覆盖率）'
        : 'Rust 2D DXF/DWG I/O & planar geometry kernel (v0.1.1 · @building-in-one/draft-wasm, 66 tests, 89.5% coverage)',
    url: 'https://github.com/zhuoju36/draft-rs',
  },
  {
    name: '@building-in-one/*',
    desc:
      props.locale === 'zh'
        ? 'BiO 官方 npm 公开包作用域（含 @building-in-one/bio 免安装 CLI、WASM 内核与官方插件包）'
        : 'Official public npm scope for BiO (@building-in-one/bio CLI, WASM kernels, and official plugins)',
    url: 'https://www.npmjs.com/org/building-in-one',
  },
])

const repoDocs = [
  { name: 'DISCLAIMER.md', url: 'https://github.com/zhuoju36/bio/blob/main/DISCLAIMER.md' },
  { name: 'LICENSE (MIT / Apache-2.0)', url: 'https://github.com/zhuoju36/bio/blob/main/LICENSE' },
  {
    name: 'THIRD_PARTY_LICENSES.md',
    url: 'https://github.com/zhuoju36/bio/blob/main/THIRD_PARTY_LICENSES.md',
  },
  { name: 'PRIVACY.md', url: 'https://github.com/zhuoju36/bio/blob/main/PRIVACY.md' },
  { name: 'SECURITY.md', url: 'https://github.com/zhuoju36/bio/blob/main/SECURITY.md' },
]
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="eyebrow">{{ msg.about.eyebrow }}</div>
        <h1>{{ msg.about.title }}</h1>
        <p class="subtitle">{{ msg.about.subtitle }}</p>
        <nav class="jump-nav" aria-label="About sections">
          <a href="#author" class="jump-pill">{{ msg.about.authorSectionTitle }}</a>
          <a href="#contact" class="jump-pill">{{ msg.about.contactSectionTitle }}</a>
          <a href="#legal" class="jump-pill">{{ msg.about.legalSectionTitle }}</a>
        </nav>
      </header>

      <!-- 1. Author -->
      <section id="author" class="about-section">
        <h2 class="section-heading">{{ msg.about.authorSectionTitle }}</h2>
        <div class="about-card">
          <div class="author-head">
            <span class="author-avatar" aria-hidden="true">
              <User :size="20" />
            </span>
            <div>
              <div class="author-name">{{ msg.about.authorName }}</div>
              <div class="author-role">{{ msg.about.authorRole }}</div>
            </div>
          </div>
          <p>{{ msg.about.authorBio }}</p>

          <div class="sub-label">{{ msg.about.authorReposLabel }}</div>
          <div class="repo-grid">
            <a
              v-for="repo in coreRepos"
              :key="repo.name"
              :href="repo.url"
              target="_blank"
              rel="noreferrer"
              class="repo-item"
            >
              <div class="repo-name">
                <span>{{ repo.name }}</span>
                <ExternalLink :size="13" />
              </div>
              <div class="repo-desc">{{ repo.desc }}</div>
            </a>
          </div>
        </div>
      </section>

      <!-- 2. Contact -->
      <section id="contact" class="about-section">
        <h2 class="section-heading">{{ msg.about.contactSectionTitle }}</h2>
        <div class="contact-grid">
          <a :href="`mailto:${msg.about.contactEmail}`" class="contact-card">
            <div class="contact-top">
              <span class="contact-icon"><Mail :size="16" /></span>
              <span class="contact-label">{{ msg.about.contactEmailLabel }}</span>
            </div>
            <div class="contact-value">{{ msg.about.contactEmail }}</div>
          </a>

          <a
            href="https://github.com/zhuoju36/bio/issues"
            target="_blank"
            rel="noreferrer"
            class="contact-card"
          >
            <div class="contact-top">
              <span class="contact-icon"><MessageSquare :size="16" /></span>
              <span class="contact-label">{{ msg.about.contactIssuesLabel }}</span>
            </div>
            <div class="contact-value">
              <span>zhuoju36/bio/issues</span>
              <ExternalLink :size="13" />
            </div>
          </a>

          <a
            href="https://github.com/zhuoju36"
            target="_blank"
            rel="noreferrer"
            class="contact-card"
          >
            <div class="contact-top">
              <span class="contact-icon"><Github :size="16" /></span>
              <span class="contact-label">{{ msg.about.contactGithubLabel }}</span>
            </div>
            <div class="contact-value">
              <span>github.com/zhuoju36</span>
              <ExternalLink :size="13" />
            </div>
          </a>

          <a
            href="https://github.com/zhuoju36/bio/blob/main/SECURITY.md"
            target="_blank"
            rel="noreferrer"
            class="contact-card"
          >
            <div class="contact-top">
              <span class="contact-icon"><ShieldAlert :size="16" /></span>
              <span class="contact-label">SECURITY.md</span>
            </div>
            <div class="contact-note">{{ msg.about.contactSecurityNote }}</div>
          </a>
        </div>
      </section>

      <!-- 3. Compliance & Disclaimer -->
      <section id="legal" class="about-section">
        <h2 class="section-heading">{{ msg.about.legalSectionTitle }}</h2>
        <div class="legal-stack">
          <div class="about-card about-card--warn">
            <h3>{{ msg.about.disclaimerTitle }}</h3>
            <ul>
              <li v-for="point in msg.about.disclaimerPoints" :key="point">{{ point }}</li>
            </ul>
          </div>

          <div class="about-card">
            <h3>{{ msg.about.licenseTitle }}</h3>
            <p>{{ msg.about.licenseBody }}</p>
            <p class="muted">{{ msg.about.thirdPartyNote }}</p>
          </div>

          <div class="about-card">
            <h3>{{ msg.about.privacyTitle }}</h3>
            <ul>
              <li v-for="point in msg.about.privacyPoints" :key="point">{{ point }}</li>
            </ul>
          </div>

          <div class="about-card">
            <h3>{{ msg.about.repoLinksTitle }}</h3>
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
          </div>
        </div>
      </section>
    </div>
  </SiteLayout>
</template>

<style scoped>
.page-wrap {
  padding-top: var(--space-7);
  padding-bottom: var(--space-8);
  max-width: 900px;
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
  margin: 0 0 var(--space-4);
  color: var(--bio-text-dim);
}

.jump-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.jump-pill {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  font-weight: 600;
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}

.jump-pill:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
  text-decoration: none;
}

.about-section {
  scroll-margin-top: calc(var(--header-height) + 20px);
  margin-bottom: var(--space-7);
}

.about-section:last-child {
  margin-bottom: 0;
}

.section-heading {
  margin: 0 0 var(--space-3);
  font-size: var(--text-h2);
  line-height: 1.3;
}

.about-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 20px 22px;
}

.about-card--warn {
  border-left: 4px solid var(--bio-warn);
  background-color: var(--bio-warn-bg);
}

.about-card h3 {
  margin: 0 0 10px;
  font-size: var(--text-h3);
}

.about-card p,
.about-card li {
  font-size: var(--text-sm);
  line-height: 1.7;
}

.about-card ul {
  margin: 0;
  padding-left: 1.3rem;
}

.muted {
  color: var(--bio-text-dim);
  margin-bottom: 0;
}

.author-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: var(--space-3);
}

.author-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--bio-accent-dim);
  border: 1px solid var(--bio-accent-border);
  color: var(--bio-accent);
  flex-shrink: 0;
}

.author-name {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--bio-text);
  font-family: var(--font-mono);
}

.author-role {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.sub-label {
  margin: var(--space-4) 0 var(--space-2);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--bio-muted);
}

.repo-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.repo-item {
  display: block;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out;
}

.repo-item:hover {
  border-color: var(--bio-accent);
  text-decoration: none;
}

@media (min-width: 681px) {
  .repo-item:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}

.repo-name {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-accent);
  margin-bottom: 4px;
}

.repo-desc {
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
  line-height: 1.5;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.contact-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 18px;
  border-radius: var(--radius-lg);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out;
}

.contact-card:hover {
  border-color: var(--bio-accent);
  text-decoration: none;
}

.contact-top {
  display: flex;
  align-items: center;
  gap: 8px;
}

.contact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
}

.contact-label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--bio-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.contact-value {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-text);
}

.contact-note {
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
  line-height: 1.5;
}

.legal-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 680px) {
  .repo-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
