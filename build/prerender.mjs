import fs from 'node:fs'
import path from 'node:path'
import { build as viteBuild } from 'vite'

const ROOT_DIR = process.cwd()
const DIST_DIR = path.resolve(ROOT_DIR, 'dist')
const SSR_OUT_DIR = path.resolve(ROOT_DIR, 'node_modules/.tmp/bio-ssr')
const CONTENT_DIR = path.resolve(ROOT_DIR, 'src/content')
const PLUGINS_JSON_PATH = path.resolve(ROOT_DIR, 'public/plugins.json')
const SITE_ORIGIN = 'https://building-in-one.com'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function readFrontmatterUpdated(mdPath) {
  const raw = fs.readFileSync(mdPath, 'utf-8')
  const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw)
  if (!fm) return undefined
  const m = /^updated:\s*['"]?(\d{4}-\d{2}-\d{2})['"]?\s*$/m.exec(fm[1] ?? '')
  return m?.[1]
}

function collectRoutes() {
  const routes = []
  const locales = ['en', 'zh']
  const staticPaths = ['/', '/download', '/suites', '/plugins', '/about']

  for (const locale of locales) {
    for (const sub of staticPaths) {
      const routePath = sub === '/' ? `/${locale}/` : `/${locale}${sub}`
      const enAlt = sub === '/' ? '/en/' : `/en${sub}`
      const zhAlt = sub === '/' ? '/zh/' : `/zh${sub}`
      routes.push({
        routePath,
        enAlt,
        zhAlt,
        priority: sub === '/' ? '1.0' : '0.8',
      })
    }
  }

  for (const locale of locales) {
    for (const section of ['guide', 'developers']) {
      const dir = path.join(CONTENT_DIR, locale, section)
      if (!fs.existsSync(dir)) continue
      const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
      for (const file of files) {
        const slug = file.slice(0, -3)
        const updated = readFrontmatterUpdated(path.join(dir, file))
        routes.push({
          routePath: `/${locale}/${section}/${slug}`,
          enAlt: `/en/${section}/${slug}`,
          zhAlt: `/zh/${section}/${slug}`,
          lastmod: updated,
          priority: '0.7',
        })
      }
    }
  }

  if (fs.existsSync(PLUGINS_JSON_PATH)) {
    const payload = JSON.parse(fs.readFileSync(PLUGINS_JSON_PATH, 'utf-8'))
    const updatedAt =
      typeof payload.updatedAt === 'string' && /^\d{4}-\d{2}-\d{2}/.test(payload.updatedAt)
        ? payload.updatedAt.slice(0, 10)
        : undefined
    const plugins = Array.isArray(payload.plugins) ? payload.plugins : []
    for (const plugin of plugins) {
      if (!plugin?.id) continue
      const encodedId = encodeURIComponent(String(plugin.id))
      for (const locale of locales) {
        routes.push({
          routePath: `/${locale}/plugins/${encodedId}`,
          enAlt: `/en/plugins/${encodedId}`,
          zhAlt: `/zh/plugins/${encodedId}`,
          lastmod: updatedAt,
          priority: '0.6',
        })
      }
    }
  }

  return routes
}

function outputFileForRoute(routePath) {
  if (routePath === '/en/' || routePath === '/zh/') {
    return path.join(DIST_DIR, routePath.slice(1), 'index.html')
  }
  const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '')
  return path.join(DIST_DIR, `${clean}.html`)
}

function buildSitemapXml(routes) {
  const items = routes
    .map((item) => {
      const loc = `${SITE_ORIGIN}${item.routePath}`
      const enHref = `${SITE_ORIGIN}${item.enAlt}`
      const zhHref = `${SITE_ORIGIN}${item.zhAlt}`
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        ...(item.lastmod ? [`    <lastmod>${escapeXml(item.lastmod)}</lastmod>`] : []),
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(enHref)}" />`,
        `    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${escapeXml(zhHref)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(enHref)}" />`,
        `    <priority>${item.priority}</priority>`,
        '  </url>',
      ]
      return lines.join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    items,
    '</urlset>',
    '',
  ].join('\n')
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build output at ${templatePath}`)
  }
  const templateHtml = fs.readFileSync(templatePath, 'utf-8')
  const routes = collectRoutes()

  fs.rmSync(SSR_OUT_DIR, { recursive: true, force: true })

  try {
    await viteBuild({
      logLevel: 'warn',
      build: {
        ssr: 'src/entry-server.ts',
        outDir: SSR_OUT_DIR,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: 'entry-server.mjs',
          },
        },
      },
    })

    const serverEntry = await import(path.join(SSR_OUT_DIR, 'entry-server.mjs'))
    let renderedCount = 0

    for (const item of routes) {
      const { appHtml, head, headHtml } = await serverEntry.renderRoute(item.routePath)
      let pageHtml = templateHtml
      pageHtml = pageHtml.replace(/<html\s+lang="[^"]*"/, `<html lang="${head.lang}"`)
      pageHtml = pageHtml.replace(
        /<!--bio-head-start-->[\s\S]*?<!--bio-head-end-->/,
        headHtml,
      )
      pageHtml = pageHtml.replace(
        '<div id="app"></div>',
        () => `<div id="app" data-ssg="1">${appHtml}</div>`,
      )
      pageHtml = pageHtml.replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '')

      const outPath = outputFileForRoute(item.routePath)
      fs.mkdirSync(path.dirname(outPath), { recursive: true })
      fs.writeFileSync(outPath, pageHtml, 'utf-8')
      renderedCount += 1
    }

    const sitemapXml = buildSitemapXml(routes)
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8')

    console.log(
      `[prerender] Rendered ${renderedCount} static HTML pages and wrote dist/sitemap.xml`,
    )
  } finally {
    fs.rmSync(SSR_OUT_DIR, { recursive: true, force: true })
  }
}

run().catch((err) => {
  console.error('[prerender] Failed:', err)
  process.exitCode = 1
})
