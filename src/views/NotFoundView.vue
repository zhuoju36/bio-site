<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SiteLayout from '@/layouts/SiteLayout.vue'
import { getMessages, type Locale } from '@/i18n'
import { usePageHead } from '@/composables/usePageHead'

const props = defineProps<{
  locale: Locale
}>()

const msg = computed(() => getMessages(props.locale))

usePageHead({
  locale: () => props.locale,
  title: () => msg.value.notFound.title,
  robots: () => 'noindex, follow',
})
</script>

<template>
  <SiteLayout :locale="locale">
    <div class="bio-container nf-wrap">
      <div class="nf-code tabular-nums">{{ msg.notFound.code }}</div>
      <h1>{{ msg.notFound.title }}</h1>
      <p>{{ msg.notFound.description }}</p>
      <div class="nf-actions">
        <RouterLink :to="`/${locale}/`" class="bio-btn bio-btn--primary">
          {{ msg.notFound.backHome }}
        </RouterLink>
        <RouterLink :to="`/${locale}/guide/getting-started`" class="bio-btn">
          {{ msg.notFound.goGuide }}
        </RouterLink>
      </div>
    </div>
  </SiteLayout>
</template>

<style scoped>
.nf-wrap {
  padding-top: var(--space-8);
  padding-bottom: var(--space-8);
  text-align: center;
}

.nf-code {
  font-family: var(--font-mono);
  font-size: 3rem;
  font-weight: 600;
  color: var(--bio-accent);
}

.nf-wrap h1 {
  margin: 8px 0 10px;
}

.nf-wrap p {
  color: var(--bio-text-dim);
  margin: 0 0 var(--space-5);
}

.nf-actions {
  display: inline-flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
