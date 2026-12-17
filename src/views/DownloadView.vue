<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Laptop,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

interface GitHubAsset {
  name: string
  browser_download_url: string
  size: number
  download_count?: number
}

interface GitHubRelease {
  tag_name: string
  name: string
  prerelease: boolean
  draft: boolean
  published_at: string
  html_url: string
  assets: GitHubAsset[]
}

type PlatformKey = 'windows' | 'macos' | 'linux'
type ChannelKey = 'stable' | 'nightly'

interface ParsedAsset {
  name: string
  url: string
  sizeLabel: string
  platform: PlatformKey
  archLabel: string
  packageKind: string
  recommended: boolean
}

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.download.title,
  description: () => msg.value.download.subtitle,
})

const loading = ref(false)
const fetchError = ref(false)
const detectedPlatform = ref<PlatformKey>('windows')
const activeChannel = ref<ChannelKey>('nightly')
const stableRelease = ref<GitHubRelease | null>(null)
const nightlyRelease = ref<GitHubRelease | null>(null)
const copiedCli = ref(false)

const RELEASES_API = 'https://api.github.com/repos/zhuoju36/bio/releases?per_page=15'
const RELEASES_PAGE = 'https://github.com/zhuoju36/bio/releases'
const NIGHTLY_PAGE = 'https://github.com/zhuoju36/bio/releases/tag/nightly-desktop'

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return ''
  const mb = bytes / (1024 * 1024)
  if (mb >= 1) return `${mb.toFixed(1)} MB`
  const kb = bytes / 1024
  return `${kb.toFixed(0)} KB`
}

function formatDate(iso: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10)
  return d.toISOString().slice(0, 10)
}

function detectClientPlatform(): PlatformKey {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = `${navigator.userAgent} ${navigator.platform}`.toLowerCase()
  if (ua.includes('mac') || ua.includes('darwin')) return 'macos'
  if (ua.includes('linux') && !ua.includes('android')) return 'linux'
  return 'windows'
}

function classifyAsset(asset: GitHubAsset, locale: Locale): ParsedAsset | null {
  const lower = asset.name.toLowerCase()
  if (lower.endsWith('.yml') || lower.endsWith('.yaml') || lower.endsWith('.blockmap')) {
    return null
  }

  let platform: PlatformKey | null = null
  let packageKind = ''
  let recommended = false

  if (lower.endsWith('.exe')) {
    platform = 'windows'
    packageKind = locale === 'zh' ? 'Windows 安装程序 (.exe)' : 'Windows Installer (.exe)'
    recommended = true
  } else if (lower.endsWith('.dmg')) {
    platform = 'macos'
    packageKind = locale === 'zh' ? 'macOS 磁盘映像 (.dmg)' : 'macOS Disk Image (.dmg)'
    recommended = true
  } else if (lower.endsWith('.appimage')) {
    platform = 'linux'
    packageKind = 'Linux AppImage'
    recommended = true
  } else if (lower.endsWith('.tar.gz')) {
    platform = 'linux'
    packageKind = locale === 'zh' ? 'Linux 便携压缩包 (.tar.gz)' : 'Linux Archive (.tar.gz)'
  } else if (lower.endsWith('.zip')) {
    if (lower.includes('mac') || lower.includes('darwin') || lower.includes('arm64')) {
      platform = 'macos'
      packageKind = locale === 'zh' ? 'macOS 压缩包 (.zip)' : 'macOS Archive (.zip)'
    } else if (lower.includes('win')) {
      platform = 'windows'
      packageKind = locale === 'zh' ? 'Windows 便携压缩包 (.zip)' : 'Windows Portable (.zip)'
    } else {
      return null
    }
  } else {
    return null
  }

  let archLabel = 'x64'
  if (lower.includes('arm64') || lower.includes('aarch64')) {
    archLabel = 'Apple Silicon (arm64)'
  } else if (platform === 'macos') {
    archLabel = 'Intel (x64)'
  }

  return {
    name: asset.name,
    url: asset.browser_download_url,
    sizeLabel: formatBytes(asset.size),
    platform,
    archLabel,
    packageKind,
    recommended,
  }
}

async function fetchReleases(): Promise<void> {
  loading.value = true
  fetchError.value = false
  try {
    const res = await fetch(RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const data = (await res.json()) as unknown
    if (!Array.isArray(data)) {
      throw new Error('Unexpected response')
    }
    const valid = data.filter(
      (item): item is GitHubRelease =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as GitHubRelease).tag_name === 'string' &&
        !(item as GitHubRelease).draft,
    )

    const foundStable = valid.find((r) => !r.prerelease) ?? null
    const foundNightly =
      valid.find((r) => r.tag_name === 'nightly-desktop') ??
      valid.find((r) => r.prerelease) ??
      null

    stableRelease.value = foundStable
    nightlyRelease.value = foundNightly
    activeChannel.value = foundStable ? 'stable' : 'nightly'
  } catch {
    fetchError.value = true
  } finally {
    loading.value = false
  }
}

const currentRelease = computed<GitHubRelease | null>(() => {
  if (activeChannel.value === 'stable') {
    return stableRelease.value ?? nightlyRelease.value
  }
  return nightlyRelease.value ?? stableRelease.value
})

const parsedAssets = computed<ParsedAsset[]>(() => {
  const rel = currentRelease.value
  if (!rel) return []
  return rel.assets
    .map((a) => classifyAsset(a, props.locale))
    .filter((item): item is ParsedAsset => item !== null)
})

const primaryRecommendedAsset = computed<ParsedAsset | null>(() => {
  const forOs = parsedAssets.value.filter((a) => a.platform === detectedPlatform.value)
  return forOs.find((a) => a.recommended) ?? forOs[0] ?? null
})

function assetsForPlatform(platform: PlatformKey): ParsedAsset[] {
  return parsedAssets.value
    .filter((a) => a.platform === platform)
    .sort((a, b) => Number(b.recommended) - Number(a.recommended))
}

const releaseVersionLabel = computed(() => {
  const rel = currentRelease.value
  if (!rel) return msg.value.download.fallbackTagLabel
  return rel.name?.trim() || rel.tag_name
})

const releaseDateLabel = computed(() => {
  const rel = currentRelease.value
  return rel?.published_at ? formatDate(rel.published_at) : ''
})

const cliCommand = 'npx @building-in-one/bio --profile struct'

async function copyCli(): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return
  try {
    await navigator.clipboard.writeText(cliCommand)
    copiedCli.value = true
    setTimeout(() => {
      copiedCli.value = false
    }, 1800)
  } catch {
    // ignore clipboard permission error
  }
}

onMounted(() => {
  detectedPlatform.value = detectClientPlatform()
  void fetchReleases()
})
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="eyebrow">{{ msg.download.eyebrow }}</div>
        <h1>{{ msg.download.title }}</h1>
        <p class="subtitle">{{ msg.download.subtitle }}</p>
      </header>

      <!-- Release channel + detected OS hero card -->
      <section class="download-hero-card">
        <div class="channel-bar">
          <div class="channel-tabs" role="tablist" :aria-label="msg.download.channelLabel">
            <button
              v-if="stableRelease"
              type="button"
              role="tab"
              :aria-selected="activeChannel === 'stable'"
              class="channel-tab"
              :class="{ 'is-active': activeChannel === 'stable' }"
              @click="activeChannel = 'stable'"
            >
              <span>{{ msg.download.stableTab }}</span>
              <span class="bio-badge bio-badge--ok">{{ stableRelease.tag_name }}</span>
            </button>

            <button
              type="button"
              role="tab"
              :aria-selected="activeChannel === 'nightly'"
              class="channel-tab"
              :class="{ 'is-active': activeChannel === 'nightly' }"
              @click="activeChannel = 'nightly'"
            >
              <span>{{ msg.download.nightlyTab }}</span>
              <span class="bio-badge bio-badge--accent">nightly-desktop</span>
            </button>
          </div>

          <button
            type="button"
            class="bio-btn bio-btn--sm"
            :disabled="loading"
            @click="fetchReleases"
          >
            <RefreshCw :size="13" :class="{ spinning: loading }" />
            <span>{{ loading ? msg.download.loadingText : msg.download.refreshButton }}</span>
          </button>
        </div>

        <div class="hero-download-body">
          <div class="hero-download-info">
            <div class="release-meta-row">
              <span class="bio-badge">
                <Laptop :size="13" />
                {{ msg.download.detectedOsPrefix }}:
                {{ msg.download.platformNames[detectedPlatform] }}
              </span>
              <span v-if="releaseDateLabel" class="meta-text tabular-nums">
                {{ msg.download.updatedPrefix }}: {{ releaseDateLabel }}
              </span>
            </div>

            <h2 class="release-title">{{ releaseVersionLabel }}</h2>
            <p class="release-desc">
              {{
                activeChannel === 'nightly'
                  ? msg.download.nightlyNote
                  : msg.download.stableNote
              }}
            </p>
          </div>

          <div class="hero-download-actions">
            <a
              v-if="primaryRecommendedAsset"
              :href="primaryRecommendedAsset.url"
              class="bio-btn bio-btn--primary download-primary-btn"
            >
              <Download :size="16" />
              <span>
                {{ msg.download.primaryButtonPrefix }}
                {{ msg.download.platformNames[detectedPlatform] }}
              </span>
              <span v-if="primaryRecommendedAsset.sizeLabel" class="btn-size tabular-nums">
                ({{ primaryRecommendedAsset.sizeLabel }})
              </span>
            </a>

            <a
              v-else
              :href="currentRelease?.html_url ?? (activeChannel === 'nightly' ? NIGHTLY_PAGE : RELEASES_PAGE)"
              target="_blank"
              rel="noreferrer"
              class="bio-btn bio-btn--primary download-primary-btn"
            >
              <Download :size="16" />
              <span>{{ msg.download.githubFallbackButton }}</span>
              <ExternalLink :size="14" />
            </a>

            <div class="secondary-links">
              <a
                :href="currentRelease?.html_url ?? NIGHTLY_PAGE"
                target="_blank"
                rel="noreferrer"
                class="meta-link"
              >
                {{ msg.download.viewOnGithub }}
                <ExternalLink :size="13" />
              </a>
              <a :href="RELEASES_PAGE" target="_blank" rel="noreferrer" class="meta-link">
                {{ msg.download.allReleasesLink }}
                <ExternalLink :size="13" />
              </a>
            </div>
          </div>
        </div>

        <div v-if="fetchError" class="fetch-notice" role="status">
          <AlertTriangle :size="15" />
          <span>{{ msg.download.fetchFallbackNotice }}</span>
        </div>
      </section>

      <!-- Per-platform download cards -->
      <section class="section-block">
        <h2 class="section-title">{{ msg.download.allPlatformsTitle }}</h2>

        <div class="platforms-grid">
          <article
            v-for="plat in (['windows', 'macos', 'linux'] as const)"
            :key="plat"
            class="platform-card"
            :class="{ 'is-detected': detectedPlatform === plat }"
          >
            <div class="platform-head">
              <div class="platform-title-wrap">
                <HardDrive :size="17" class="platform-icon" />
                <h3 class="platform-name">{{ msg.download.platformNames[plat] }}</h3>
              </div>
              <span v-if="detectedPlatform === plat" class="bio-badge bio-badge--ok">
                {{ msg.download.currentOsBadge }}
              </span>
            </div>

            <p class="platform-desc">{{ msg.download.platformHints[plat] }}</p>

            <div v-if="assetsForPlatform(plat).length > 0" class="asset-list">
              <a
                v-for="asset in assetsForPlatform(plat)"
                :key="asset.name"
                :href="asset.url"
                class="asset-row"
              >
                <div class="asset-main">
                  <div class="asset-kind">
                    <span>{{ asset.packageKind }}</span>
                    <span v-if="asset.recommended" class="bio-badge bio-badge--accent">
                      {{ msg.download.recommendedBadge }}
                    </span>
                  </div>
                  <div class="asset-file">{{ asset.name }}</div>
                </div>
                <div class="asset-right">
                  <span class="asset-arch">{{ asset.archLabel }}</span>
                  <span v-if="asset.sizeLabel" class="asset-size tabular-nums">
                    {{ asset.sizeLabel }}
                  </span>
                  <Download :size="15" class="asset-dl-icon" />
                </div>
              </a>
            </div>

            <div v-else class="asset-empty">
              <span>{{ msg.download.assetsUnavailableHint }}</span>
              <a :href="NIGHTLY_PAGE" target="_blank" rel="noreferrer" class="meta-link">
                {{ msg.download.viewOnGithub }}
                <ExternalLink :size="13" />
              </a>
            </div>
          </article>
        </div>
      </section>

      <!-- Structural end-user first-launch tips + Unsigned notice -->
      <section class="section-block two-col-grid">
        <article class="info-card">
          <div class="info-card-head">
            <ShieldCheck :size="17" class="info-icon" />
            <h3>{{ msg.download.installNotesTitle }}</h3>
          </div>
          <ul class="info-list">
            <li v-for="note in msg.download.installNotes" :key="note">{{ note }}</li>
          </ul>
          <div class="card-foot">
            <RouterLink :to="`/${locale}/guide/structural-workflow`" class="meta-link">
              {{ msg.download.structuralGuideLink }}
            </RouterLink>
          </div>
        </article>

        <article class="info-card">
          <div class="info-card-head">
            <Terminal :size="17" class="info-icon" />
            <h3>{{ msg.download.cliTitle }}</h3>
          </div>
          <p class="info-desc">{{ msg.download.cliDescription }}</p>
          <div class="cli-box">
            <code>{{ cliCommand }}</code>
            <button type="button" class="bio-btn bio-btn--sm" @click="copyCli">
              <Check v-if="copiedCli" :size="13" />
              <Copy v-else :size="13" />
              <span>{{ copiedCli ? msg.plugins.copiedInstall : msg.plugins.copyInstall }}</span>
            </button>
          </div>
          <p class="info-sub">{{ msg.download.cliNote }}</p>
        </article>
      </section>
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
  margin: 0;
  color: var(--bio-text-dim);
  max-width: 740px;
}

.download-hero-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 22px;
  margin-bottom: var(--space-7);
}

.channel-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--bio-line);
  margin-bottom: 18px;
}

.channel-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.channel-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
}

.channel-tab.is-active {
  border-color: var(--bio-accent);
  background-color: var(--bio-accent-dim);
  color: var(--bio-text);
}

.hero-download-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-5);
  flex-wrap: wrap;
}

.hero-download-info {
  flex: 1 1 360px;
  min-width: 0;
}

.release-meta-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.meta-text {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.release-title {
  margin: 0 0 8px;
  font-size: var(--text-h2);
  font-family: var(--font-mono);
}

.release-desc {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  line-height: 1.65;
  max-width: 620px;
}

.hero-download-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

.download-primary-btn {
  height: 44px;
  padding: 0 20px;
  font-size: var(--text-sm);
}

.btn-size {
  font-weight: 400;
  opacity: 0.9;
}

.secondary-links {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.meta-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: var(--text-xs);
  font-weight: 600;
}

.fetch-notice {
  margin-top: 16px;
  padding: 10px 12px;
  border: 1px solid var(--bio-line);
  border-left: 3px solid var(--bio-warn);
  border-radius: var(--radius-md);
  background-color: var(--bio-warn-bg);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-block {
  margin-bottom: var(--space-7);
}

.section-title {
  margin: 0 0 var(--space-4);
  font-size: var(--text-h2);
}

.platforms-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.platform-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.platform-card.is-detected {
  border-color: var(--bio-accent-border);
}

.platform-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.platform-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.platform-icon {
  color: var(--bio-accent);
  flex-shrink: 0;
}

.platform-name {
  margin: 0;
  font-size: var(--text-h3);
}

.platform-desc {
  margin: 0;
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
  line-height: 1.55;
}

.asset-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.asset-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-surface);
  color: var(--bio-text);
  text-decoration: none;
  transition: border-color var(--dur-fast) ease-out, background-color var(--dur-fast) ease-out;
}

.asset-row:hover {
  border-color: var(--bio-accent);
  background-color: var(--bio-panel);
  text-decoration: none;
}

.asset-main {
  min-width: 0;
}

.asset-kind {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: var(--text-xs);
  font-weight: 600;
}

.asset-file {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--bio-muted);
  word-break: break-all;
  margin-top: 2px;
}

.asset-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.asset-arch,
.asset-size {
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
}

.asset-dl-icon {
  color: var(--bio-accent);
}

.asset-empty {
  padding: 12px;
  border: 1px dashed var(--bio-line);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.two-col-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.info-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-card-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-card-head h3 {
  margin: 0;
  font-size: var(--text-h3);
}

.info-icon {
  color: var(--bio-accent);
  flex-shrink: 0;
}

.info-list {
  margin: 0;
  padding-left: 1.25rem;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  line-height: 1.7;
}

.info-desc,
.info-sub {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  line-height: 1.6;
}

.info-sub {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.cli-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-field);
  overflow-x: auto;
}

.cli-box code {
  font-size: var(--text-xs);
  color: var(--bio-text);
  white-space: nowrap;
}

.card-foot {
  margin-top: auto;
  padding-top: 4px;
}

.spinning {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 980px) {
  .platforms-grid,
  .two-col-grid {
    grid-template-columns: 1fr;
  }

  .hero-download-actions {
    align-items: flex-start;
  }
}
</style>
