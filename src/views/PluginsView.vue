<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Layers,
  Package,
  Search,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-vue-next'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'
import initialCatalog, {
  type PluginCatalogEntry,
  type PluginCatalogPayload,
} from 'virtual:bio-plugins'

const props = defineProps<{
  locale: Locale
  pluginId?: string
}>()

const router = useRouter()
const msg = computed(() => getMessages(props.locale))

const initialPlugins = Array.isArray(initialCatalog.plugins) ? initialCatalog.plugins : []
const plugins = ref<PluginCatalogEntry[]>(initialPlugins)
const loading = ref(initialPlugins.length === 0)
const loadError = ref(false)
const searchQuery = ref('')
const selectedCategory = ref<string>('all')
const selectedProfile = ref<string>('all')
const copiedId = ref<string | null>(null)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const WORKBENCH_PROFILES = ['modeling', 'arch-scheme', 'struct', 'cad-only', 'bim'] as const

const activePlugin = computed(() => {
  if (!props.pluginId) return null
  return plugins.value.find((item) => item.id === props.pluginId) ?? null
})

usePageHead({
  locale: () => props.locale,
  title: () =>
    activePlugin.value
      ? `${pluginName(activePlugin.value)} · ${msg.value.plugins.eyebrow}`
      : msg.value.plugins.title,
  description: () =>
    activePlugin.value ? pluginDescription(activePlugin.value) : msg.value.plugins.subtitle,
  robots: () => (props.pluginId && !activePlugin.value ? 'noindex, follow' : undefined),
})

function pluginName(entry: PluginCatalogEntry): string {
  return props.locale === 'en' && entry.nameEn ? entry.nameEn : entry.name
}

function pluginDescription(entry: PluginCatalogEntry): string {
  return props.locale === 'en' && entry.descriptionEn ? entry.descriptionEn : entry.description
}

function pluginHighlights(entry: PluginCatalogEntry): string[] {
  if (props.locale === 'en' && entry.highlightsEn && entry.highlightsEn.length > 0) {
    return entry.highlightsEn
  }
  return entry.highlights ?? []
}

function categoryLabel(category: string): string {
  return msg.value.plugins.categories[category] ?? category
}

function suiteRoleLabel(entry: PluginCatalogEntry): string {
  const role = entry.suiteRole ?? 'addon'
  return msg.value.plugins.suiteRoleLabels[role] ?? role
}

function suiteName(suiteId: string): string {
  return msg.value.plugins.suiteNames[suiteId] ?? `--profile ${suiteId}`
}

function requiredSuitesOf(entry: PluginCatalogEntry): string[] {
  return entry.requiredSuites ?? []
}

function findByPackageName(packageName: string): PluginCatalogEntry | undefined {
  return plugins.value.find((p) => p.packageName === packageName)
}

function installCommand(entry: PluginCatalogEntry): string {
  return `bio plugin install ${entry.packageName}`
}

const categories = computed(() => {
  const seen = new Set<string>()
  for (const item of plugins.value) {
    if (item.category) seen.add(item.category)
  }
  return [...seen]
})

const filteredPlugins = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase()
  return plugins.value.filter((entry) => {
    if (selectedCategory.value !== 'all' && entry.category !== selectedCategory.value) {
      return false
    }
    if (
      selectedProfile.value !== 'all' &&
      !(entry.profiles ?? []).includes(selectedProfile.value)
    ) {
      return false
    }
    if (keyword === '') return true
    const haystack = [
      entry.id,
      entry.packageName,
      entry.name,
      entry.nameEn ?? '',
      entry.description,
      entry.descriptionEn ?? '',
      entry.author ?? '',
      suiteRoleLabel(entry),
      ...requiredSuitesOf(entry),
      ...requiredSuitesOf(entry).map(suiteName),
      ...(entry.tags ?? []),
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(keyword)
  })
})

const countText = computed(() =>
  msg.value.plugins.countLabel
    .replace('{shown}', String(filteredPlugins.value.length))
    .replace('{total}', String(plugins.value.length)),
)

async function loadCatalog(): Promise<void> {
  loading.value = true
  loadError.value = false
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}plugins.json`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = (await response.json()) as PluginCatalogPayload
    if (!Array.isArray(data.plugins)) throw new Error('Invalid plugins payload')
    plugins.value = data.plugins
  } catch {
    loadError.value = true
  } finally {
    loading.value = false
  }
}

function resetFilters(): void {
  searchQuery.value = ''
  selectedCategory.value = 'all'
  selectedProfile.value = 'all'
}

function openDetails(id: string): void {
  void router.push(`/${props.locale}/plugins/${encodeURIComponent(id)}`)
}

function closeDetails(): void {
  void router.push(`/${props.locale}/plugins`)
}

async function copyInstall(entry: PluginCatalogEntry): Promise<void> {
  const cmd = installCommand(entry)
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(cmd)
    }
  } catch {
    // Fallback silently if clipboard permission is unavailable
  }
  copiedId.value = entry.id
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedId.value = null
  }, 1800)
}

function handleKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && activePlugin.value !== null) {
    closeDetails()
  }
}

watch(
  () => activePlugin.value,
  (plugin) => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = plugin ? 'hidden' : ''
  },
)

onMounted(() => {
  if (plugins.value.length === 0) {
    void loadCatalog()
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeydown)
  }
})

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="head-row">
          <div>
            <div class="eyebrow">{{ msg.plugins.eyebrow }}</div>
            <h1>{{ msg.plugins.title }}</h1>
            <p class="subtitle">{{ msg.plugins.subtitle }}</p>
          </div>
          <RouterLink :to="`/${locale}/developers/quickstart-plugin`" class="bio-btn">
            <Code2 :size="16" />
            <span>{{ msg.plugins.buildCta }}</span>
          </RouterLink>
        </div>
      </header>

      <!-- Filter & Search Controls -->
      <section class="toolbar-panel" aria-label="Marketplace filters">
        <div class="toolbar-top">
          <div class="search-wrap">
            <Search :size="16" class="search-icon" aria-hidden="true" />
            <input
              v-model="searchQuery"
              type="search"
              class="search-input"
              :placeholder="msg.plugins.searchPlaceholder"
              :aria-label="msg.plugins.searchLabel"
            />
          </div>

          <label class="profile-select-wrap">
            <span class="profile-select-label">{{ msg.plugins.profileFilterLabel }}</span>
            <select v-model="selectedProfile" class="profile-select">
              <option value="all">{{ msg.plugins.allProfiles }}</option>
              <option v-for="prof in WORKBENCH_PROFILES" :key="prof" :value="prof">
                --profile {{ prof }}
              </option>
            </select>
          </label>
        </div>

        <div class="toolbar-bottom">
          <div class="category-pills" role="tablist" :aria-label="msg.plugins.allCategories">
            <button
              type="button"
              role="tab"
              class="cat-pill"
              :class="{ 'is-active': selectedCategory === 'all' }"
              :aria-selected="selectedCategory === 'all'"
              @click="selectedCategory = 'all'"
            >
              {{ msg.plugins.allCategories }}
            </button>
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              role="tab"
              class="cat-pill"
              :class="{ 'is-active': selectedCategory === cat }"
              :aria-selected="selectedCategory === cat"
              @click="selectedCategory = cat"
            >
              {{ categoryLabel(cat) }}
            </button>
          </div>
          <span class="result-count tabular-nums">{{ countText }}</span>
        </div>
      </section>

      <!-- States -->
      <div v-if="loading" class="state-box">
        <Package :size="20" />
        <span>{{ msg.plugins.loadingText }}</span>
      </div>

      <div v-else-if="loadError" class="state-box state-box--error">
        <span>{{ msg.plugins.loadErrorTitle }}</span>
        <button type="button" class="bio-btn" @click="loadCatalog">
          {{ msg.plugins.retryButton }}
        </button>
      </div>

      <div v-else-if="filteredPlugins.length === 0" class="state-box state-box--empty">
        <div class="empty-title">{{ msg.plugins.emptyTitle }}</div>
        <p class="empty-body">{{ msg.plugins.emptyBody }}</p>
        <button type="button" class="bio-btn bio-btn--primary" @click="resetFilters">
          {{ msg.plugins.resetFilters }}
        </button>
      </div>

      <!-- Plugin Cards Grid -->
      <div v-else class="plugins-grid">
        <article v-for="entry in filteredPlugins" :key="entry.id" class="plugin-card">
          <div class="card-head">
            <div class="card-badges">
              <div class="card-badge-group">
                <span class="cat-badge">{{ categoryLabel(entry.category) }}</span>
                <span
                  class="role-badge"
                  :class="`role-badge--${entry.suiteRole ?? 'addon'}`"
                >
                  {{ suiteRoleLabel(entry) }}
                </span>
              </div>
              <span
                class="bio-badge"
                :class="entry.official ? 'bio-badge--ok' : 'bio-badge--accent'"
              >
                <ShieldCheck v-if="entry.official" :size="12" />
                {{ entry.official ? msg.plugins.officialBadge : msg.plugins.communityBadge }}
              </span>
            </div>
            <h2 class="card-title">{{ pluginName(entry) }}</h2>
            <div class="card-pkg">{{ entry.packageName }}</div>
          </div>

          <p class="card-desc">{{ pluginDescription(entry) }}</p>

          <div class="card-meta">
            <div class="suite-req-row">
              <Layers :size="13" class="meta-icon" aria-hidden="true" />
              <span class="req-label">{{ msg.plugins.requiresSuiteLabel }}</span>
              <template v-if="requiredSuitesOf(entry).length > 0">
                <span
                  v-for="suiteId in requiredSuitesOf(entry)"
                  :key="suiteId"
                  class="suite-chip"
                >
                  {{ suiteName(suiteId) }}
                </span>
              </template>
              <span v-else class="suite-chip suite-chip--universal">
                {{ msg.plugins.anySuiteLabel }}
              </span>
            </div>
            <div v-if="(entry.tags ?? []).length > 0" class="tag-chips">
              <span v-for="tag in (entry.tags ?? []).slice(0, 4)" :key="tag" class="mini-tag">
                #{{ tag }}
              </span>
            </div>
          </div>

          <div class="card-actions">
            <button
              type="button"
              class="bio-btn bio-btn--primary card-action-btn"
              @click="copyInstall(entry)"
            >
              <Check v-if="copiedId === entry.id" :size="14" />
              <Copy v-else :size="14" />
              <span>{{
                copiedId === entry.id ? msg.plugins.copiedInstall : msg.plugins.copyInstall
              }}</span>
            </button>
            <button type="button" class="bio-btn card-action-btn" @click="openDetails(entry.id)">
              <span>{{ msg.plugins.detailsButton }}</span>
            </button>
          </div>
        </article>
      </div>

      <!-- Community Publishing Callout -->
      <section class="publish-callout">
        <div>
          <h2>{{ msg.plugins.publishTitle }}</h2>
          <p>{{ msg.plugins.publishBody }}</p>
        </div>
        <RouterLink :to="`/${locale}/developers/quickstart-plugin`" class="bio-btn">
          {{ msg.plugins.publishCta }}
        </RouterLink>
      </section>
    </div>

    <!-- Detail Drawer / Modal -->
    <div
      v-if="activePlugin"
      class="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="pluginName(activePlugin)"
      @click.self="closeDetails"
    >
      <div class="drawer-panel">
        <div class="drawer-head">
          <div>
            <div class="card-badges">
              <div class="card-badge-group">
                <span class="cat-badge">{{ categoryLabel(activePlugin.category) }}</span>
                <span
                  class="role-badge"
                  :class="`role-badge--${activePlugin.suiteRole ?? 'addon'}`"
                >
                  {{ suiteRoleLabel(activePlugin) }}
                </span>
              </div>
              <span
                class="bio-badge"
                :class="activePlugin.official ? 'bio-badge--ok' : 'bio-badge--accent'"
              >
                <ShieldCheck v-if="activePlugin.official" :size="12" />
                {{
                  activePlugin.official ? msg.plugins.officialBadge : msg.plugins.communityBadge
                }}
              </span>
            </div>
            <h2 class="drawer-title">{{ pluginName(activePlugin) }}</h2>
            <div class="card-pkg">{{ activePlugin.packageName }}</div>
          </div>
          <button
            type="button"
            class="close-btn"
            :aria-label="msg.plugins.closeDetails"
            @click="closeDetails"
          >
            <X :size="18" />
          </button>
        </div>

        <div class="drawer-body">
          <p class="drawer-desc">{{ pluginDescription(activePlugin) }}</p>

          <div class="install-box">
            <div class="install-head">
              <span class="install-title">
                <Terminal :size="14" />
                {{ msg.plugins.installTitle }}
              </span>
              <button
                type="button"
                class="copy-inline-btn"
                @click="copyInstall(activePlugin)"
              >
                <Check v-if="copiedId === activePlugin.id" :size="13" />
                <Copy v-else :size="13" />
                <span>{{
                  copiedId === activePlugin.id
                    ? msg.plugins.copiedInstall
                    : msg.plugins.copyInstall
                }}</span>
              </button>
            </div>
            <pre class="install-code"><code>{{ installCommand(activePlugin) }}</code></pre>
          </div>

          <div v-if="pluginHighlights(activePlugin).length > 0" class="drawer-block">
            <h3>{{ msg.plugins.highlightsLabel }}</h3>
            <ul class="highlights-list">
              <li v-for="item in pluginHighlights(activePlugin)" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="drawer-block">
            <h3>{{ msg.plugins.compatibleProfilesLabel }}</h3>
            <p class="dependency-notice">
              {{
                requiredSuitesOf(activePlugin).length > 0
                  ? msg.plugins.dependencyNotice
                  : msg.plugins.universalNotice
              }}
            </p>
            <div v-if="requiredSuitesOf(activePlugin).length > 0" class="profile-chips">
              <span
                v-for="suiteId in requiredSuitesOf(activePlugin)"
                :key="suiteId"
                class="suite-chip suite-chip--lg"
              >
                <span>{{ suiteName(suiteId) }}</span>
                <code>--profile {{ suiteId }}</code>
              </span>
            </div>
            <div v-else class="profile-chips">
              <span class="suite-chip suite-chip--universal suite-chip--lg">
                {{ msg.plugins.anySuiteLabel }}
              </span>
            </div>
          </div>

          <div
            v-if="(activePlugin.recommendedPlugins ?? []).length > 0"
            class="drawer-block"
          >
            <h3>{{ msg.plugins.recommendedLabel }}</h3>
            <div class="profile-chips">
              <template v-for="pkg in activePlugin.recommendedPlugins" :key="pkg">
                <button
                  v-if="findByPackageName(pkg)"
                  type="button"
                  class="recommended-btn"
                  @click="openDetails(findByPackageName(pkg)!.id)"
                >
                  <Package :size="12" aria-hidden="true" />
                  <span>{{ pluginName(findByPackageName(pkg)!) }}</span>
                </button>
                <span v-else class="profile-chip">{{ pkg }}</span>
              </template>
            </div>
          </div>

          <div v-if="(activePlugin.tags ?? []).length > 0" class="drawer-block">
            <h3>{{ msg.plugins.tagsLabel }}</h3>
            <div class="tag-chips">
              <span v-for="tag in activePlugin.tags" :key="tag" class="mini-tag">
                #{{ tag }}
              </span>
            </div>
          </div>

          <dl class="detail-meta-grid">
            <div>
              <dt>{{ msg.plugins.suiteRoleSectionLabel }}</dt>
              <dd>{{ suiteRoleLabel(activePlugin) }}</dd>
            </div>
            <div v-if="activePlugin.author">
              <dt>{{ msg.plugins.authorLabel }}</dt>
              <dd>{{ activePlugin.author }}</dd>
            </div>
            <div v-if="activePlugin.license">
              <dt>{{ msg.plugins.licenseLabel }}</dt>
              <dd>{{ activePlugin.license }}</dd>
            </div>
            <div v-if="activePlugin.homepage" class="meta-full">
              <dt>{{ msg.plugins.repoLabel }}</dt>
              <dd>
                <a :href="activePlugin.homepage" target="_blank" rel="noreferrer" class="repo-link">
                  <span>{{ activePlugin.homepage }}</span>
                  <ExternalLink :size="13" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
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
  margin-bottom: var(--space-5);
}

.head-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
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
  max-width: 720px;
}

.toolbar-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: 16px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  margin-bottom: var(--space-5);
}

.toolbar-top {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  flex: 1 1 280px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--bio-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 38px;
  padding: 0 12px 0 36px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-field);
  color: var(--bio-text);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
}

.search-input::placeholder {
  color: var(--bio-muted);
}

.profile-select-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.profile-select-label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--bio-muted);
  white-space: nowrap;
}

.profile-select {
  height: 38px;
  padding: 0 10px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-field);
  color: var(--bio-text);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
}

.toolbar-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cat-pill {
  padding: 5px 11px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-surface);
  color: var(--bio-text-dim);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--dur-fast) ease-out, color var(--dur-fast) ease-out,
    background-color var(--dur-fast) ease-out;
}

.cat-pill:hover {
  border-color: var(--bio-line-hover);
  color: var(--bio-text);
}

.cat-pill.is-active {
  border-color: var(--bio-accent);
  background-color: var(--bio-accent-dim);
  color: var(--bio-accent);
}

.result-count {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  white-space: nowrap;
}

.state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--space-7) var(--space-4);
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  color: var(--bio-text-dim);
  text-align: center;
}

.state-box--error {
  border-color: var(--bio-error);
  background-color: var(--bio-error-bg);
}

.empty-title {
  font-size: var(--text-h3);
  font-weight: 600;
  color: var(--bio-text);
}

.empty-body {
  margin: 0;
  color: var(--bio-text-dim);
  font-size: var(--text-sm);
}

.plugins-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.plugin-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: 20px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  transition: border-color var(--dur-fast) ease-out;
}

.plugin-card:hover {
  border-color: var(--bio-line-hover);
}

.card-badges {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 8px;
}

.card-badge-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.role-badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 500;
  border: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  color: var(--bio-text-dim);
}

.role-badge--builtin {
  color: var(--bio-text-dim);
  border-color: var(--bio-line);
  background-color: var(--bio-surface);
}

.role-badge--addon {
  color: var(--bio-warn);
  border-color: var(--bio-warn);
  background-color: var(--bio-warn-bg);
}

.role-badge--universal {
  color: var(--bio-ok);
  border-color: var(--bio-ok);
  background-color: var(--bio-ok-bg);
}

.cat-badge {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--bio-accent);
}

.card-title {
  margin: 0 0 4px;
  font-size: var(--text-h3);
  line-height: 1.3;
}

.card-pkg {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--bio-muted);
  word-break: break-all;
}

.card-desc {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  line-height: 1.6;
  flex: 1 1 auto;
}

.card-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.profile-chips,
.tag-chips {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.meta-icon {
  color: var(--bio-muted);
}

.suite-req-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.req-label {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.suite-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background-color: var(--bio-accent-dim);
  border: 1px solid var(--bio-accent-border);
  font-size: var(--text-xs);
  color: var(--bio-accent);
  font-weight: 500;
}

.suite-chip code {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--bio-text-dim);
}

.suite-chip--lg {
  padding: 4px 10px;
}

.suite-chip--universal {
  background-color: var(--bio-ok-bg);
  border-color: var(--bio-ok);
  color: var(--bio-ok);
}

.profile-chip {
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background-color: var(--bio-surface);
  border: 1px solid var(--bio-line);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--bio-text-dim);
}

.mini-tag {
  font-size: var(--text-xs);
  color: var(--bio-muted);
}

.card-actions {
  display: flex;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid var(--bio-line);
}

.card-action-btn {
  flex: 1 1 0;
  height: 34px;
  padding: 0 10px;
  font-size: var(--text-xs);
}

.publish-callout {
  margin-top: var(--space-7);
  padding: 22px 24px;
  border: 1px solid var(--bio-accent-border);
  border-radius: var(--radius-lg);
  background-color: var(--bio-surface);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.publish-callout h2 {
  margin: 0 0 6px;
  font-size: var(--text-h3);
}

.publish-callout p {
  margin: 0;
  color: var(--bio-text-dim);
  font-size: var(--text-sm);
  max-width: 680px;
}

/* Detail Drawer */
.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background-color: var(--bio-backdrop);
  display: flex;
  justify-content: flex-end;
}

.drawer-panel {
  width: min(560px, 100vw);
  height: 100%;
  background-color: var(--bio-panel);
  border-left: 1px solid var(--bio-line);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.drawer-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
  padding: 20px 24px;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
}

.drawer-title {
  margin: 0 0 4px;
  font-size: var(--text-h2);
  line-height: 1.25;
}

.close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-panel);
  color: var(--bio-text-dim);
  cursor: pointer;
  flex-shrink: 0;
}

.close-btn:hover {
  border-color: var(--bio-line-hover);
  color: var(--bio-text);
}

.drawer-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 20px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.drawer-desc {
  margin: 0;
  color: var(--bio-text-dim);
  line-height: 1.65;
}

.install-box {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-md);
  background-color: var(--bio-field);
  overflow: hidden;
}

.install-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
}

.install-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--bio-text-dim);
}

.copy-inline-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-sm);
  background-color: var(--bio-panel);
  color: var(--bio-text);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
}

.copy-inline-btn:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
}

.install-code {
  margin: 0;
  padding: 12px;
  font-size: var(--text-xs);
  color: var(--bio-accent);
  overflow-x: auto;
}

.drawer-block h3 {
  margin: 0 0 8px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-text);
}

.dependency-notice {
  margin: 0 0 10px;
  font-size: var(--text-xs);
  line-height: 1.5;
  color: var(--bio-text-dim);
}

.recommended-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--bio-line);
  background-color: var(--bio-surface);
  color: var(--bio-text);
  font-size: var(--text-xs);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.recommended-btn:hover {
  border-color: var(--bio-accent);
  color: var(--bio-accent);
}

.highlights-list {
  margin: 0;
  padding-left: 18px;
  color: var(--bio-text-dim);
  font-size: var(--text-sm);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.detail-meta-grid {
  margin: 0;
  padding-top: var(--space-3);
  border-top: 1px solid var(--bio-line);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

.detail-meta-grid dt {
  font-size: var(--text-xs);
  color: var(--bio-muted);
  margin-bottom: 2px;
}

.detail-meta-grid dd {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text);
}

.meta-full {
  grid-column: 1 / -1;
}

.repo-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  word-break: break-all;
}

@media (max-width: 1024px) {
  .plugins-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .plugins-grid {
    grid-template-columns: 1fr;
  }
}
</style>
