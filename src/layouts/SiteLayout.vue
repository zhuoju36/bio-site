<script setup lang="ts">
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import DisclaimerBanner from '@/components/DisclaimerBanner.vue'
import type { Locale } from '@/i18n'

defineProps<{
  locale: Locale
  showBanner?: boolean
}>()
</script>

<template>
  <div class="site-shell">
    <DisclaimerBanner v-if="showBanner" :locale="locale" />
    <SiteHeader :locale="locale" />
    <main class="site-main">
      <slot />
    </main>
    <SiteFooter :locale="locale" />
  </div>
</template>

<style scoped>
.site-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-main {
  flex: 1;
}
</style>
