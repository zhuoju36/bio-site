import {
  createMemoryHistory,
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type Router,
} from 'vue-router'
import { detectPreferredLocale, isLocale, type Locale } from '@/i18n'
import HomeView from '@/views/HomeView.vue'
import DownloadView from '@/views/DownloadView.vue'
import SuitesView from '@/views/SuitesView.vue'
import PluginsView from '@/views/PluginsView.vue'
import DocPageView from '@/views/DocPageView.vue'
import AboutView from '@/views/AboutView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

function extractLocale(route: RouteLocationNormalized): Locale {
  const raw = route.params.lang
  return isLocale(raw) ? raw : 'en'
}

export function createBioRouter(ssr = false): Router {
  return createRouter({
    history: ssr ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) {
        return { el: to.hash, behavior: 'smooth' }
      }
      return { top: 0 }
    },
    routes: [
      {
        path: '/',
        redirect: () => `/${detectPreferredLocale()}/`,
      },
      {
        path: '/:lang(en|zh)',
        name: 'home',
        component: HomeView,
        props: (route) => ({ locale: extractLocale(route) }),
      },
      {
        path: '/:lang(en|zh)/download',
        name: 'download',
        component: DownloadView,
        props: (route) => ({ locale: extractLocale(route) }),
      },
      {
        path: '/:lang(en|zh)/suites',
        name: 'suites',
        component: SuitesView,
        props: (route) => ({ locale: extractLocale(route) }),
      },
      {
        path: '/:lang(en|zh)/plugins/:id?',
        name: 'plugins',
        component: PluginsView,
        props: (route) => ({
          locale: extractLocale(route),
          pluginId:
            typeof route.params.id === 'string' && route.params.id !== ''
              ? route.params.id
              : undefined,
        }),
      },
      {
        path: '/:lang(en|zh)/guide',
        redirect: (to) => `/${String(to.params.lang)}/guide/getting-started`,
      },
      {
        path: '/:lang(en|zh)/developers',
        redirect: (to) => `/${String(to.params.lang)}/developers/architecture`,
      },
      {
        path: '/:lang(en|zh)/guide/:slug',
        name: 'guide-doc',
        component: DocPageView,
        props: (route) => ({
          locale: extractLocale(route),
          section: 'guide' as const,
          slug: String(route.params.slug ?? 'getting-started'),
        }),
      },
      {
        path: '/:lang(en|zh)/developers/:slug',
        name: 'dev-doc',
        component: DocPageView,
        props: (route) => ({
          locale: extractLocale(route),
          section: 'developers' as const,
          slug: String(route.params.slug ?? 'architecture'),
        }),
      },
      {
        path: '/:lang(en|zh)/roadmap',
        redirect: (to) => `/${String(to.params.lang)}/developers/architecture`,
      },
      {
        path: '/:lang(en|zh)/about',
        name: 'about',
        component: AboutView,
        props: (route) => ({ locale: extractLocale(route) }),
      },
      {
        path: '/:lang(en|zh)/legal',
        redirect: (to) => `/${String(to.params.lang)}/about#legal`,
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFoundView,
        props: () => ({ locale: detectPreferredLocale() }),
      },
    ],
  })
}
