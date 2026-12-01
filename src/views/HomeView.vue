<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  BookOpen,
  Box,
  Building2,
  Code2,
  Compass,
  Cpu,
  DraftingCompass,
  Github,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => undefined,
  description: () => msg.value.meta.defaultDescription,
})

type ShotId = 'struct' | 'members' | 'cad' | 'plugins'

const activeShot = ref<ShotId>('struct')

const shots = computed<Record<ShotId, { label: string; src: string; profile: string }>>(() => ({
  struct: {
    label: msg.value.home.shotTabs.struct,
    src: '/images/shell-portal-frame.png',
    profile: 'BIO_PROFILE=struct',
  },
  members: {
    label: msg.value.home.shotTabs.members,
    src: '/images/shell-members.png',
    profile: 'BIO_PROFILE=struct',
  },
  cad: {
    label: msg.value.home.shotTabs.cad,
    src: '/images/draft-extract.png',
    profile: 'BIO_PROFILE=cad-only',
  },
  plugins: {
    label: msg.value.home.shotTabs.plugins,
    src: '/images/settings-plugin.png',
    profile: 'Settings → Plugin Management',
  },
}))

const currentShot = computed(() => shots.value[activeShot.value])

const sdkSnippet = `import { Service } from '@building-in-one/bio-sdk'
import type { ChangePayload, PluginContext } from '@building-in-one/bio-sdk'

export class HelloService extends Service {
  static inject = ['bio']

  constructor(ctx: PluginContext) {
    super(ctx, 'hello')
    ctx.on('element.changed', (payload: ChangePayload) => {
      console.log('changed:', payload.elementId)
    })
  }
}`

function pillarIcon(id: string) {
  if (id === 'ai') return Sparkles
  if (id === 'human') return Cpu
  if (id === 'federated') return Layers
  return ShieldCheck
}

function suiteIcon(id: string) {
  if (id === 'cad-only') return DraftingCompass
  if (id === 'modeling') return Box
  if (id === 'arch-scheme') return Building2
  return Compass
}
</script>

<template>
  <SiteLayout :locale="locale" :show-banner="true">
    <!-- Hero -->
    <section class="hero-section">
      <div class="bio-container hero-grid">
        <div class="hero-copy">
          <div class="hero-eyebrow">{{ msg.home.eyebrow }}</div>
          <h1 class="hero-title">{{ msg.home.heroTitle }}</h1>
          <p class="hero-subtitle">{{ msg.home.heroSubtitle }}</p>

          <div class="hero-actions">
            <RouterLink :to="`/${locale}/guide/getting-started`" class="bio-btn bio-btn--primary">
              <BookOpen :size="16" />
              {{ msg.home.ctaUserGuide }}
            </RouterLink>
            <RouterLink :to="`/${locale}/developers/quickstart-plugin`" class="bio-btn">
              <Code2 :size="16" />
              {{ msg.home.ctaDevDocs }}
            </RouterLink>
            <a
              href="https://github.com/zhuoju36/bio"
              target="_blank"
              rel="noreferrer"
              class="bio-btn"
            >
              <Github :size="16" />
              {{ msg.home.ctaGithub }}
            </a>
          </div>
        </div>

        <div class="hero-media">
          <div class="shot-tabs" role="tablist">
            <button
              v-for="(shot, key) in shots"
              :key="key"
              type="button"
              role="tab"
              :aria-selected="activeShot === key"
              class="shot-tab"
              :class="{ 'is-active': activeShot === key }"
              @click="activeShot = key"
            >
              {{ shot.label }}
            </button>
          </div>
          <div class="shot-frame">
            <div class="shot-chrome">
              <span class="shot-dots"><i /><i /><i /></span>
              <span class="shot-caption">
                {{ msg.home.shotCaptionPrefix }} · {{ currentShot.profile }}
              </span>
            </div>
            <img :src="currentShot.src" :alt="currentShot.label" class="shot-img" />
          </div>
        </div>
      </div>

      <!-- Metrics Bar -->
      <div class="bio-container stats-grid">
        <div class="stat-card">
          <div class="stat-label">{{ msg.home.stats.versionLabel }}</div>
          <div class="stat-val tabular-nums">{{ msg.home.stats.versionValue }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">{{ msg.home.stats.testsLabel }}</div>
          <div class="stat-val tabular-nums">{{ msg.home.stats.testsValue }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">{{ msg.home.stats.coverageLabel }}</div>
          <div class="stat-val tabular-nums">{{ msg.home.stats.coverageValue }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">{{ msg.home.stats.licenseLabel }}</div>
          <div class="stat-val">{{ msg.home.stats.licenseValue }}</div>
        </div>
      </div>
    </section>

    <!-- Core Pillars -->
    <section class="page-section">
      <div class="bio-container">
        <div class="section-eyebrow">{{ msg.home.pillarsEyebrow }}</div>
        <h2 class="section-title">{{ msg.home.pillarsTitle }}</h2>
        <p class="section-subtitle">{{ msg.home.pillarsSubtitle }}</p>

        <div class="pillars-grid">
          <article v-for="pillar in msg.home.pillars" :key="pillar.id" class="panel-card">
            <div class="pillar-top">
              <span class="pillar-icon">
                <component :is="pillarIcon(pillar.id)" :size="18" />
              </span>
              <span class="bio-badge bio-badge--accent">{{ pillar.badge }}</span>
            </div>
            <h3 class="card-title">{{ pillar.title }}</h3>
            <p class="card-desc">{{ pillar.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Four Official Suites (2x2) -->
    <section class="page-section section-alt">
      <div class="bio-container">
        <div class="status-head">
          <div>
            <div class="section-eyebrow">{{ msg.home.suitesEyebrow }}</div>
            <h2 class="section-title">{{ msg.home.suitesTitle }}</h2>
            <p class="section-subtitle">{{ msg.home.suitesSubtitle }}</p>
          </div>
          <RouterLink :to="`/${locale}/suites`" class="bio-btn">
            {{ msg.home.suitesMoreLink }}
          </RouterLink>
        </div>

        <div class="suites-grid">
          <article v-for="suite in msg.suites.items" :key="suite.id" class="panel-card suite-overview-card">
            <div class="suite-overview-top">
              <div class="suite-overview-title">
                <span class="pillar-icon">
                  <component :is="suiteIcon(suite.id)" :size="18" />
                </span>
                <div>
                  <code class="suite-profile-code">BIO_PROFILE={{ suite.profileId }}</code>
                  <h3 class="card-title">{{ suite.name }}</h3>
                </div>
              </div>
              <span
                class="bio-badge"
                :class="{
                  'bio-badge--ok': suite.badgeTone === 'ok',
                  'bio-badge--accent': suite.badgeTone === 'accent',
                  'bio-badge--warn': suite.badgeTone === 'warn',
                }"
              >
                {{ suite.badge }}
              </span>
            </div>

            <p class="card-desc">{{ suite.tagline }}</p>

            <ul class="suite-overview-list">
              <li v-for="point in suite.highlights.slice(0, 2)" :key="point">{{ point }}</li>
            </ul>

            <div class="suite-overview-foot">
              <div class="suite-plugin-chips">
                <code
                  v-for="plugin in suite.plugins.slice(0, 3)"
                  :key="plugin.id"
                  class="mini-chip"
                >
                  {{ plugin.id }}
                </code>
                <span v-if="suite.plugins.length > 3" class="mini-more">
                  +{{ suite.plugins.length - 3 }}
                </span>
              </div>
              <RouterLink :to="`/${locale}/suites#${suite.id}`" class="suite-detail-link">
                {{ msg.home.suitesCardAction }}
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Dual-Track Entry (End Users vs Developers) -->
    <section class="page-section">
      <div class="bio-container">
        <div class="section-eyebrow">{{ msg.home.tracksEyebrow }}</div>
        <h2 class="section-title">{{ msg.home.tracksTitle }}</h2>

        <div class="tracks-grid">
          <article class="panel-card track-card">
            <span class="bio-badge bio-badge--ok">{{ msg.home.userTrack.badge }}</span>
            <h3 class="track-title">{{ msg.home.userTrack.title }}</h3>
            <p class="card-desc">{{ msg.home.userTrack.description }}</p>
            <ol class="track-steps">
              <li v-for="step in msg.home.userTrack.steps" :key="step">{{ step }}</li>
            </ol>
            <div class="track-foot">
              <RouterLink :to="msg.home.userTrack.ctaLink" class="bio-btn bio-btn--primary">
                {{ msg.home.userTrack.cta }}
                <ArrowRight :size="15" />
              </RouterLink>
            </div>
          </article>

          <article class="panel-card track-card">
            <span class="bio-badge bio-badge--accent">{{ msg.home.devTrack.badge }}</span>
            <h3 class="track-title">{{ msg.home.devTrack.title }}</h3>
            <p class="card-desc">{{ msg.home.devTrack.description }}</p>
            <div class="code-preview">
              <div class="code-preview-head">{{ msg.home.devTrack.codeTitle }}</div>
              <pre class="code-preview-body"><code>{{ sdkSnippet }}</code></pre>
            </div>
            <div class="track-foot">
              <RouterLink :to="msg.home.devTrack.ctaLink" class="bio-btn">
                {{ msg.home.devTrack.cta }}
                <ArrowRight :size="15" />
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Transparent Capability Status -->
    <section class="page-section section-alt">
      <div class="bio-container">
        <div class="status-head">
          <div>
            <div class="section-eyebrow">{{ msg.home.statusEyebrow }}</div>
            <h2 class="section-title">{{ msg.home.statusTitle }}</h2>
            <p class="section-subtitle">{{ msg.home.statusSubtitle }}</p>
          </div>
          <RouterLink :to="`/${locale}/roadmap`" class="bio-btn">
            {{ msg.home.statusLinkText }}
          </RouterLink>
        </div>

        <div class="cap-table-wrap">
          <table class="cap-table">
            <tbody>
              <tr v-for="row in msg.home.capabilities" :key="row.area">
                <td class="cap-area">{{ row.area }}</td>
                <td class="cap-status">
                  <span
                    class="bio-badge"
                    :class="{
                      'bio-badge--ok': row.status === 'delivered',
                      'bio-badge--warn': row.status === 'partial',
                    }"
                  >
                    {{ row.statusLabel }}
                  </span>
                </td>
                <td class="cap-details">{{ row.details }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </SiteLayout>
</template>

<style scoped>
.hero-section {
  position: relative;
  padding-top: var(--space-7);
  padding-bottom: var(--space-7);
  border-bottom: 1px solid var(--bio-line);
  background-image:
    linear-gradient(to right, var(--bio-grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--bio-grid-line) 1px, transparent 1px);
  background-size: 36px 36px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr 1.12fr;
  gap: var(--space-6);
  align-items: center;
}

.hero-eyebrow {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--bio-accent);
  margin-bottom: var(--space-3);
}

.hero-title {
  font-size: var(--text-hero);
  line-height: 1.15;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin: 0 0 var(--space-4);
}

.hero-subtitle {
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--bio-text-dim);
  margin: 0 0 var(--space-5);
  max-width: 560px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-media {
  min-width: 0;
}

.shot-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.shot-tab {
  padding: 5px 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}

.shot-tab.is-active {
  border-color: var(--bio-accent);
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
}

.shot-frame {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background-color: var(--bio-field);
}

.shot-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
}

.shot-dots {
  display: inline-flex;
  gap: 5px;
}

.shot-dots i {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--bio-line-hover);
}

.shot-caption {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.shot-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.stat-card {
  padding: 14px 16px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-panel);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  margin-bottom: 4px;
}

.stat-val {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--bio-text);
}

.page-section {
  padding: var(--space-8) 0;
  border-bottom: 1px solid var(--bio-line);
}

.section-alt {
  background-color: var(--bio-surface);
}

.section-eyebrow {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--bio-accent);
  margin-bottom: 8px;
}

.section-title {
  font-size: var(--text-h2);
  font-weight: 600;
  line-height: 1.3;
  margin: 0 0 10px;
}

.section-subtitle {
  margin: 0 0 var(--space-5);
  color: var(--bio-text-dim);
  max-width: 680px;
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--space-4);
}

.panel-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 20px;
}

.pillar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.pillar-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--radius-md);
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
}

.card-title {
  font-size: var(--text-h3);
  font-weight: 600;
  margin: 0 0 8px;
}

.card-desc {
  margin: 0;
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--bio-text-dim);
}

.tracks-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
  margin-top: var(--space-5);
}

.suites-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.suite-overview-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.suite-overview-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.suite-overview-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.suite-overview-title .card-title {
  margin: 0;
}

.suite-profile-code {
  display: block;
  font-size: var(--text-xs);
  color: var(--bio-muted);
  margin-bottom: 2px;
}

.suite-overview-list {
  margin: 0;
  padding-left: 1.2rem;
  font-size: var(--text-sm);
  color: var(--bio-text);
  line-height: 1.65;
}

.suite-overview-foot {
  margin-top: auto;
  padding-top: 10px;
  border-top: 1px solid var(--bio-line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.suite-plugin-chips {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.mini-chip {
  font-size: 0.72rem;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-field);
  color: var(--bio-text-dim);
}

.mini-more {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.suite-detail-link {
  font-size: var(--text-sm);
  font-weight: 600;
  white-space: nowrap;
}

.track-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.track-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.track-steps {
  margin: 0;
  padding-left: 1.25rem;
  font-size: var(--text-sm);
  color: var(--bio-text);
  line-height: 1.75;
}

.code-preview {
  width: 100%;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-field);
  overflow: hidden;
}

.code-preview-head {
  padding: 6px 12px;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  font-size: var(--text-xs);
  color: var(--bio-muted);
  font-family: var(--font-mono);
}

.code-preview-body {
  margin: 0;
  padding: 12px 14px;
  font-size: 0.8rem;
  line-height: 1.55;
  overflow-x: auto;
  color: var(--bio-text);
}

.track-foot {
  margin-top: auto;
  padding-top: 4px;
}

.status-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: var(--space-5);
}

.status-head .section-subtitle {
  margin-bottom: 0;
}

.cap-table-wrap {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  background-color: var(--bio-panel);
}

.cap-table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-sm);
}

.cap-table td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--bio-line);
  vertical-align: top;
}

.cap-table tr:last-child td {
  border-bottom: none;
}

.cap-area {
  font-weight: 600;
  color: var(--bio-text);
  min-width: 220px;
}

.cap-status {
  white-space: nowrap;
}

.cap-details {
  color: var(--bio-text-dim);
}

@media (max-width: 1024px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .stats-grid,
  .pillars-grid,
  .suites-grid,
  .tracks-grid {
    grid-template-columns: 1fr;
  }
}
</style>
