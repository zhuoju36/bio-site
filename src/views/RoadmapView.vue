<script setup lang="ts">
import { computed } from 'vue'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.roadmap.title,
  description: () => msg.value.roadmap.subtitle,
})
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container page-wrap">
      <header class="page-head">
        <div class="eyebrow">{{ msg.roadmap.eyebrow }}</div>
        <h1>{{ msg.roadmap.title }}</h1>
        <p class="subtitle">{{ msg.roadmap.subtitle }}</p>
      </header>

      <section class="block">
        <h2>{{ msg.roadmap.deliveredTitle }}</h2>
        <div class="phases-grid">
          <article v-for="phase in msg.roadmap.phases" :key="phase.id" class="phase-card">
            <div class="phase-top">
              <span class="phase-id tabular-nums">{{ phase.id }}</span>
              <span
                class="bio-badge"
                :class="{
                  'bio-badge--ok': phase.status === 'delivered',
                  'bio-badge--warn': phase.status === 'partial',
                }"
              >
                {{ phase.statusLabel }}
              </span>
            </div>
            <h3>{{ phase.title }}</h3>
            <p>{{ phase.summary }}</p>
          </article>
        </div>
      </section>

      <section class="block">
        <h2>{{ msg.roadmap.upcomingTitle }}</h2>
        <p class="block-sub">{{ msg.roadmap.principlesTitle }}</p>
        <div class="principles-grid">
          <article v-for="p in msg.roadmap.principles" :key="p.title" class="principle-card">
            <h3>{{ p.title }}</h3>
            <p>{{ p.reject }}</p>
          </article>
        </div>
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
  max-width: 720px;
}

.block + .block {
  margin-top: var(--space-7);
}

.block h2 {
  margin: 0 0 var(--space-3);
  font-size: var(--text-h2);
}

.block-sub {
  margin: 0 0 var(--space-4);
  color: var(--bio-text-dim);
}

.phases-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);
}

.phase-card,
.principle-card {
  border: 1px solid var(--bio-line);
  border-radius: var(--radius-lg);
  background-color: var(--bio-panel);
  padding: 18px 20px;
}

.phase-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.phase-id {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--bio-accent);
}

.phase-card h3,
.principle-card h3 {
  margin: 0 0 6px;
  font-size: var(--text-h3);
}

.phase-card p,
.principle-card p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--bio-text-dim);
  line-height: 1.65;
}

.principles-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

@media (max-width: 900px) {
  .phases-grid,
  .principles-grid {
    grid-template-columns: 1fr;
  }
}
</style>
