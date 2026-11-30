<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  Box,
  Building2,
  Check,
  Compass,
  Copy,
  DraftingCompass,
  Info,
  Layers,
} from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))
const copiedId = ref<string | null>(null)

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.suites.title,
  description: () => msg.value.suites.subtitle,
})

function suiteIcon(id: string) {
  if (id === 'cad-only') return DraftingCompass
  if (id === 'modeling') return Box
  if (id === 'arch-scheme') return Building2
  return Compass
}

async function copyLaunchCmd(id: string, cmd: string): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  await navigator.clipboard.writeText(cmd)
  copiedId.value = id
  window.setTimeout(() => {
    if (copiedId.value === id) copiedId.value = null
  }, 1500)
}
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="eyebrow">{{ msg.suites.eyebrow }}</div>
        <h1>{{ msg.suites.title }}</h1>
        <p class="subtitle">{{ msg.suites.subtitle }}</p>

        <nav class="anchor-pills" aria-label="Suites quick jump">
          <a
            v-for="suite in msg.suites.items"
            :key="suite.id"
            :href="`#${suite.id}`"
            class="anchor-pill"
          >
            <component :is="suiteIcon(suite.id)" :size="14" />
            <span>{{ suite.name }}</span>
            <code class="pill-code">{{ suite.profileId }}</code>
          </a>
        </nav>
      </header>

      <div class="suites-stack">
        <section
          v-for="suite in msg.suites.items"
          :id="suite.id"
          :key="suite.id"
          class="suite-card"
        >
          <div class="suite-main">
            <div class="suite-head">
              <div class="suite-title-row">
                <span class="suite-icon">
                  <component :is="suiteIcon(suite.id)" :size="20" />
                </span>
                <div>
                  <div class="suite-meta-row">
                    <code class="profile-tag">BIO_PROFILE={{ suite.profileId }}</code>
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
                  <h2 class="suite-name">{{ suite.name }}</h2>
                </div>
              </div>
              <p class="suite-tagline">{{ suite.tagline }}</p>
              <p class="suite-audience">{{ suite.audience }}</p>
            </div>

            <ul class="suite-highlights">
              <li v-for="item in suite.highlights" :key="item">{{ item }}</li>
            </ul>

            <div class="suite-block">
              <div class="block-label">{{ msg.suites.bundleLabel }}</div>
              <div class="bundle-source">{{ suite.bundleSource }}</div>
            </div>

            <div class="suite-block">
              <div class="block-label">{{ msg.suites.pluginsLabel }}</div>
              <ul class="plugin-list">
                <li v-for="plugin in suite.plugins" :key="plugin.id">
                  <code class="plugin-id">{{ plugin.id }}</code>
                  <span class="plugin-desc">{{ plugin.label }}</span>
                </li>
              </ul>
            </div>

            <div class="suite-block">
              <div class="block-label">{{ msg.suites.launchLabel }}</div>
              <div class="cmd-box">
                <code class="cmd-text">{{ suite.launchCmd }}</code>
                <button
                  type="button"
                  class="cmd-copy"
                  @click="copyLaunchCmd(suite.id, suite.launchCmd)"
                >
                  <Check v-if="copiedId === suite.id" :size="13" />
                  <Copy v-else :size="13" />
                  <span>{{ copiedId === suite.id ? msg.docs.copiedCode : msg.docs.copyCode }}</span>
                </button>
              </div>
            </div>

            <div class="suite-note">
              <Info :size="15" class="note-icon" />
              <div>
                <strong>{{ msg.suites.noteLabel }}: </strong>
                <span>{{ suite.note }}</span>
              </div>
            </div>

            <div class="suite-actions">
              <RouterLink :to="suite.guideLink" class="bio-btn bio-btn--primary">
                {{ suite.guideText }}
                <ArrowRight :size="15" />
              </RouterLink>
            </div>
          </div>

          <div class="suite-visual">
            <div v-if="suite.screenshot" class="visual-frame">
              <div class="visual-chrome">
                <span class="visual-dots"><i /><i /><i /></span>
                <span class="visual-caption">{{ suite.screenshot.caption }}</span>
              </div>
              <img
                :src="suite.screenshot.src"
                :alt="suite.screenshot.alt"
                class="visual-img"
              />
            </div>

            <div v-else class="visual-frame arch-box">
              <div class="visual-chrome">
                <span class="visual-dots"><i /><i /><i /></span>
                <span class="visual-caption">{{ msg.suites.architectureLabel }}</span>
              </div>
              <div class="arch-body">
                <div class="arch-layer arch-layer--accent">
                  <Layers :size="15" />
                  <div>
                    <div class="arch-layer-title">L5 · UI & Commands</div>
                    <div class="arch-layer-sub">
                      three.js viewport · command-line dock · Gumball / Osnap
                    </div>
                  </div>
                </div>
                <div class="arch-layer">
                  <div class="arch-layer-title">
                    L2 · {{ suite.id === 'arch-scheme' ? 'ArchDocument & Scheme Bundle' : 'Pure Geometry Document' }}
                  </div>
                  <div class="arch-layer-sub">
                    bio-geo · NURBS / Polysurface · Mesh · SDF
                  </div>
                </div>
                <div class="arch-layer">
                  <div class="arch-layer-title">L3 · Multi-Kernel SPI</div>
                  <div class="arch-layer-sub">
                    OCCT WASM (optional Native Sidecar) · Manifold-3D · libfive
                  </div>
                </div>
                <div class="arch-layer">
                  <div class="arch-layer-title">L1 · 3D Exchange</div>
                  <div class="arch-layer-sub">STEP · IGES · BREP · Rhino .3dm · glTF 2.0</div>
                </div>
              </div>
            </div>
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
  max-width: 740px;
}

.anchor-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.anchor-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
  color: var(--bio-text);
  font-size: var(--text-sm);
  font-weight: 600;
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out;
}

.anchor-pill:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
  text-decoration: none;
}

.pill-code {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  font-weight: 400;
}

.suites-stack {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.suite-card {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: var(--space-6);
  align-items: start;
  padding: 26px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  scroll-margin-top: calc(var(--header-height) + 20px);
}

.suite-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.suite-title-row {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 10px;
}

.suite-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
  flex-shrink: 0;
}

.suite-meta-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}

.profile-tag {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.suite-name {
  margin: 0;
  font-size: var(--text-h2);
  line-height: 1.25;
}

.suite-tagline {
  margin: 0 0 6px;
  font-weight: 600;
  color: var(--bio-text);
}

.suite-audience {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
}

.suite-highlights {
  margin: 0;
  padding-left: 1.25rem;
  font-size: var(--text-sm);
  color: var(--bio-text);
  line-height: 1.7;
}

.suite-block {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.block-label {
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--bio-muted);
}

.bundle-source {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
}

.plugin-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.plugin-list li {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
  font-size: var(--text-sm);
}

.plugin-id {
  font-size: var(--text-xs);
  padding: 2px 7px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-field);
  color: var(--bio-accent);
}

.plugin-desc {
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
}

.cmd-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-field);
}

.cmd-text {
  font-size: 0.8rem;
  color: var(--bio-text);
  overflow-x: auto;
  white-space: nowrap;
}

.cmd-copy {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  cursor: pointer;
  flex-shrink: 0;
}

.cmd-copy:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
}

.suite-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border-left: 3px solid var(--bio-warn);
  background-color: var(--bio-warn-bg);
  font-size: var(--text-xs);
  line-height: 1.6;
  color: var(--bio-text);
}

.note-icon {
  color: var(--bio-warn);
  flex-shrink: 0;
  margin-top: 2px;
}

.suite-actions {
  padding-top: 2px;
}

.suite-visual {
  min-width: 0;
}

.visual-frame {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background-color: var(--bio-field);
}

.visual-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
}

.visual-dots {
  display: inline-flex;
  gap: 5px;
}

.visual-dots i {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--bio-line-hover);
}

.visual-caption {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.visual-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}

.arch-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.arch-layer {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-panel);
}

.arch-layer--accent {
  border-color: var(--bio-accent-border);
  background-color: var(--bio-accent-dim);
}

.arch-layer-title {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--bio-text);
  margin-bottom: 2px;
}

.arch-layer-sub {
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
}

@media (max-width: 960px) {
  .suite-card {
    grid-template-columns: 1fr;
    padding: 20px;
  }
}
</style>
