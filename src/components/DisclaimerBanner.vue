<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { AlertTriangle, X } from 'lucide-vue-next'
import { getMessages, type Locale } from '@/i18n'
import { useUiStore } from '@/stores/ui'

const props = defineProps<{
  locale: Locale
}>()

const ui = useUiStore()
const msg = computed(() => getMessages(props.locale))
</script>

<template>
  <div v-if="!ui.disclaimerDismissed" class="disclaimer-bar" role="region" aria-label="Status notice">
    <div class="bio-container bar-inner">
      <div class="bar-content">
        <span class="bio-badge bio-badge--warn">
          <AlertTriangle :size="12" />
          {{ msg.disclaimerBar.badge }}
        </span>
        <span class="bar-text">{{ msg.disclaimerBar.text }}</span>
        <RouterLink :to="`/${locale}/about#legal`" class="bar-link">
          {{ msg.disclaimerBar.linkText }}
        </RouterLink>
      </div>
      <button
        type="button"
        class="dismiss-btn"
        :aria-label="msg.disclaimerBar.dismiss"
        @click="ui.dismissDisclaimer()"
      >
        <X :size="14" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.disclaimer-bar {
  background-color: var(--bio-surface);
  border-bottom: 1px solid var(--bio-line);
  font-size: var(--text-xs);
}

.bar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 7px;
  padding-bottom: 7px;
}

.bar-content {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.bar-text {
  color: var(--bio-text-dim);
}

.bar-link {
  font-weight: 600;
  white-space: nowrap;
}

.dismiss-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: transparent;
  color: var(--bio-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.dismiss-btn:hover {
  color: var(--bio-text);
  background-color: var(--bio-panel);
}
</style>
