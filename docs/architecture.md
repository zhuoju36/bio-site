# BiO Website Technical Architecture & Deployment (`architecture.md`)

> **Status**: v1.0 Draft (2026-11-30)  
> **Runtime**: Node.js 24 LTS (`^24.12.0`) + `pnpm 12`  
> **Stack**: Vite 8 + Vue 3 + TypeScript 6 + Vue Router 5 + Pinia 4  
> **Deployment**: Cloudflare Pages (platform-agnostic static `dist/`)

---

## 1. 架构目标与原则

1. **官网与文档一体化**：使用同一个 Vite + Vue 3 应用同时承载营销/展示型页面（首页、路线图、合规页）与 Markdown 驱动的双轨文档中心（使用手册 + 开发者文档），共享导航、主题、语言状态与设计 Token。
2. **中英双语一等公民**：语言前缀直接体现在 URL（`/en/...`、`/zh/...`），所有页面具备独立的 SEO 标题、描述、`hreflang` 与可分享链接。
3. **静态优先、平台无关**：构建输出纯静态产物 `dist/`（推荐通过 SSG 预渲染每个双语路由为真实 HTML），零运行时后端依赖，部署到 Cloudflare Pages 同时保留随时迁移到 GitHub Pages 或自托管 Nginx 的能力。
4. **简单够用，拒绝过度抽象**：遵循主仓库 `bio/AGENTS.md` 的工程原则——优先成熟社区库、不写无用的配置层、先跑通 MVP 再演进。

---

## 2. 目录结构约定

```text
bio-site/
├── docs/                        # 本仓库的设计与规划文档（不直接打包进站点）
│   ├── site-plan.md             # 站点定位、受众、Sitemap 与迭代计划
│   ├── design-spec.md           # 视觉规范与 Design Tokens
│   └── architecture.md          # 本文件：前端架构与部署方案
├── public/                      # 原样拷贝到 dist/ 根目录的静态资源
│   ├── _headers                 # Cloudflare Pages 响应头（缓存、安全头）
│   ├── _redirects               # Cloudflare Pages 路由与回退规则
│   ├── favicon.svg
│   └── images/                  # 官网截图与架构图（WebP/PNG，需压缩）
├── src/
│   ├── main.ts                  # 应用入口（支持 SSG / SPA 双模式）
│   ├── App.vue
│   ├── router/                  # 路由定义（/:lang 嵌套路由 + 404）
│   ├── i18n/                    # 界面固定文案（en.ts / zh.ts + 语言工具）
│   ├── stores/                  # Pinia 状态（仅存主题、移动端侧栏等轻状态）
│   ├── styles/
│   │   ├── tokens.css           # 唯一 Design Token 来源（亮/暗双主题）
│   │   ├── base.css             # 全局重置、排版、无障碍焦点环
│   │   └── prose.css            # Markdown 文档正文、表格、代码块样式
│   ├── layouts/
│   │   ├── SiteLayout.vue       # 官网通用外壳（Header + Main + Footer）
│   │   └── DocsLayout.vue       # 文档三栏外壳（左目录 + 正文 + 右 TOC + 上下篇）
│   ├── components/              # 共享 UI 组件（Header、LangSwitch、ThemeToggle、Callout 等）
│   ├── views/                   # 顶级页面（HomeView、DocPageView、RoadmapView、LegalView、NotFoundView）
│   └── content/                 # Markdown 站点内容（按语言与受众分区）
│       ├── registry.ts          # 侧边栏导航树、上下篇顺序、元数据索引
│       ├── en/
│       │   ├── guide/           # 英文使用手册（*.md）
│       │   └── developers/      # 英文开发者文档（*.md）
│       └── zh/
│           ├── guide/           # 中文使用手册（*.md）
│           └── developers/      # 中文开发者文档（*.md）
├── .nvmrc                       # 24
├── .node-version                # 24
├── AGENTS.md                    # 协作与工程红线
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 3. 中英双语路由与 i18n 方案

### 3.1 URL 规范
- 英文：`/en/`、`/en/guide/getting-started`、`/en/developers/quickstart-plugin`、`/en/roadmap`、`/en/legal`
- 中文：`/zh/`、`/zh/guide/getting-started`、`/zh/developers/quickstart-plugin`、`/zh/roadmap`、`/zh/legal`
- 根路径 `/`：
  - 客户端检查 `localStorage['bio-site.lang']` → 若无则读取 `navigator.language`（`zh*` 跳 `/zh/`，其余跳 `/en/`）。
  - Cloudflare Pages 侧可选配置边缘跳转或静态 fallback，确保搜索引擎爬虫也能从 `/` 正确发现 `/en/` 与 `/zh/`。

### 3.2 语言切换行为
- 点击顶栏语言切换按钮时，**保持当前路径不变、仅替换语言前缀**（例如 `/zh/guide/structural-workflow` ↔ `/en/guide/structural-workflow`），并写入 `localStorage['bio-site.lang']`。
- 页面切换语言时同步更新 `<html lang="zh-CN">` 或 `<html lang="en">`，以及 `<title>`、`<meta name="description">` 与 `<link rel="alternate" hreflang="...">`。

### 3.3 文案分层
- **UI 固定文案**（导航、按钮、页脚、404、免责条）：放在 `src/i18n/en.ts` 与 `src/i18n/zh.ts`，用 TypeScript 强类型约束保证两个文件键集合 100% 一致（缺键在 `vue-tsc` 阶段直接报错）。
- **长篇手册与开发文档**：以独立 `.md` 文件存放在 `src/content/{en,zh}/{guide,developers}/`，每篇包含 YAML Frontmatter（`title`、`description`、`order`、`updated`）。

---

## 4. Markdown 文档渲染管线

为保持依赖轻量且构建产物高性能，文档渲染全部在**构建期（Build Time）**完成，不在浏览器端引入笨重的运行时 Markdown 解析器或完整语法高亮库：

- **构建期编译**：使用 `unplugin-vue-markdown`（基于 `markdown-it`）或自定义 Vite 插件将 `.md` 编译为 Vue 组件。
- **代码高亮**：使用 `shiki` 在构建期生成静态高亮 HTML（支持亮/暗双主题 CSS 变量），零客户端高亮运行时开销。
- **自动能力**：
  - 自动为 `h2` / `h3` 生成锚点 ID 与右侧「本页大纲（TOC）」数据。
  - 代码块自动注入语言标签与复制按钮。
  - 支持标准 Callout 提示框语法（`> [!NOTE]` / `[!TIP]` / `[!WARNING]` / `[!CAUTION]`）。

---

## 5. SEO 与静态预渲染（SSG）

- **MVP 阶段**：先确保标准 `pnpm run build`（`vue-tsc --build` + `vite build`）干净产出静态 SPA，配合每个路由的动态 Head 元数据（`@unhead/vue`）。
- **上线前增强（Phase 1 收尾）**：接入 `vite-ssg`（或构建后预渲染脚本）为 `src/content/registry.ts` 中的全部 `/en/...` 与 `/zh/...` 路由预渲染静态 HTML，并自动生成 `sitemap.xml` 与 `robots.txt`，使全球搜索引擎与社交分享卡片（Twitter / OpenGraph / 飞书 / 微信）无需执行 JS 即可读取准确标题与摘要。

---

## 6. Cloudflare Pages 部署方案

### 6.1 构建配置（Cloudflare Pages 控制台）

| 配置项 | 值 |
| --- | --- |
| **Framework preset** | None / Vite |
| **Build command** | `pnpm run build` |
| **Build output directory** | `dist` |
| **Node.js version** | `24`（通过环境变量 `NODE_VERSION=24` 与仓库 `.nvmrc` 双重保证） |
| **Package manager** | `pnpm`（读取 `package.json` 中的 `packageManager` 字段） |
| **Production branch** | `main` |
| **Preview deployments** | 开启（每个 PR 自动生成独立预览域名） |

### 6.2 静态配置文件（`public/`）

- `public/_headers`：
  - `/assets/*`：`Cache-Control: public, max-age=31536000, immutable`（Vite 带内容哈希的资源永久缓存）
  - `/*`：基础安全头（`X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`X-Frame-Options: DENY`）
- `public/_redirects`：
  - 若使用纯 SPA 模式，配置 `/* /index.html 200`；若已启用 SSG 预渲染，优先命中真实静态 HTML，仅对未知路径返回 `404.html`（404 状态码）。

### 6.3 与主仓库 `bio` 的内容同步策略

- **MVP 阶段**：手动维护文档与精选截图（从 `bio/docs/ui-mockups/` 挑选高清晰度真机图并压缩为 WebP 放入 `public/images/`），避免跨仓构建耦合。
- **Phase 2（可选）**：增加一个本地辅助脚本（如 `scripts/check-sync.mjs`），在更新文档时检查 `bio` 仓库的版本号、测试数量与 `terminology.md` 术语一致性。
