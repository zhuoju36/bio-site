# bio-site — BiO Official Website & Documentation

> Official bilingual website and unified documentation ([**building-in-one.com**](https://building-in-one.com) — User Manual + Developer Guide) for [**BiO — Building in One**](https://github.com/zhuoju36/bio).

---

## 文档索引（Documentation First）

在编写页面或内容之前，请先阅读以下设计文档：

- **[docs/site-plan.md](docs/site-plan.md)** — 站点定位、双轨受众（最终用户使用手册 + 开发者指南）、中英双语 Sitemap 与分阶段计划
- **[docs/design-spec.md](docs/design-spec.md)** — 视觉与交互规范（承接 `bio` 深色工程色板 + 浅色文档阅读主题 + 响应式断点）
- **[docs/architecture.md](docs/architecture.md)** — 前端目录约定、双语路由、Markdown 构建管线、SSG 与 Cloudflare Pages 部署方案
- **[AGENTS.md](AGENTS.md)** — 仓库工程规范、双语同步要求、术语红线与验证标准

---

## 技术栈与环境要求

- **Node.js**: `24 LTS`（`^24.12.0`，见 `.nvmrc` / `.node-version`）
- **Package Manager**: `pnpm 12`
- **Frontend**: Vite 8 + Vue 3 + TypeScript 6 + Vue Router 5 + Pinia 4
- **Deployment**: Cloudflare Pages（纯静态 / SSG 预渲染产物）

---

## 本地开发

```bash
pnpm install      # 安装依赖
pnpm dev          # 启动本地开发服务器
pnpm type-check   # 仅执行 vue-tsc 类型检查
pnpm build        # 执行类型检查 + 生产构建（输出到 dist/）
pnpm preview      # 本地预览生产构建产物
```
