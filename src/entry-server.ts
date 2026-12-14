import { renderToString } from 'vue/server-renderer'
import { createBioApp } from './app'
import {
  DEFAULT_OG_IMAGE,
  HEAD_COLLECTOR_KEY,
  SITE_ORIGIN,
  buildHeadHtml,
  type HeadCollector,
  type HeadSnapshot,
} from './seo/siteMeta'

export async function renderRoute(url: string): Promise<{ appHtml: string; head: HeadSnapshot; headHtml: string }> {
  const { app, router } = createBioApp({ ssr: true })
  const collector: HeadCollector = {}
  app.provide(HEAD_COLLECTOR_KEY, collector)

  await router.push(url)
  await router.isReady()

  const appHtml = await renderToString(app)
  const head: HeadSnapshot = collector.current ?? {
    lang: 'en',
    title: 'BiO — Building in One',
    description:
      'Open-source, AI-native, composable plugin platform for engineering design.',
    canonicalUrl: `${SITE_ORIGIN}/en/`,
    robots: 'index, follow',
    ogType: 'website',
    ogLocale: 'en_US',
    ogImage: DEFAULT_OG_IMAGE,
    hreflangs: [
      { hreflang: 'en', href: `${SITE_ORIGIN}/en/` },
      { hreflang: 'zh-Hans', href: `${SITE_ORIGIN}/zh/` },
      { hreflang: 'x-default', href: `${SITE_ORIGIN}/en/` },
    ],
  }

  return {
    appHtml,
    head,
    headHtml: buildHeadHtml(head),
  }
}
