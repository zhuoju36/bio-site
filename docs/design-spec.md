# BiO Website Visual & Interaction Design Spec (`design-spec.md`)

> **Status**: v1.0 Draft (2026-11-30)  
> **Reference SSOT**: Visual palette and restraint principles inherit directly from `bio/docs/ui-design-spec.md` (`packages/bio-ui/src/tokens.ts`), adapted for public web & long-form documentation reading.

---

## 1. 视觉定位与设计原则

BiO 官网不是花哨的 SaaS 营销页，而是**现代精密工程平台的门户与手册**。

1. **品牌同源**：默认使用与 BiO 工作台一致的**深色工程基调**（`#10151c` 底色 + `#4cc2ff` 精密蓝强调），让用户从官网进入软件时视觉完全连续；同时提供**浅色主题**切换，满足长时间阅读文档的习惯。
2. **克制与信息清晰度优先**：避免夸张渐变、玻璃拟态、大面积重阴影或超过 300ms 的装饰动效；用清晰的层级、细边框（`1px solid`）、留白与等宽数值排版建立专业感。
3. **单一 Token 来源**：所有颜色、间距、字号、圆角、阴影、动效必须来自 `src/styles/tokens.css` 的 CSS Custom Properties，禁止组件内散落硬编码色值。
4. **双语排版等质**：中英文共享同一套排版节奏；英文标题简洁紧凑，中文正文保证行高（`1.7`–`1.75`）与段落呼吸感；数值/版本号/坐标统一启用 `font-variant-numeric: tabular-nums`。
5. **可访问性（A11y）**：正文对比度达到 WCAG AA（≥ 4.5:1），键盘 Tab 可达、焦点环清晰可见，状态提示（成功/警告/错误/实验性）不单靠颜色表达。

---

## 2. 主题与色彩体系（Design Tokens）

### 2.1 深色主题（默认，`data-theme="dark"`，严格对齐 `bio`）

| 语义组 | CSS Token | 色值 | 用途 |
| --- | --- | --- | --- |
| **背景层** | `--bio-bg` | `#10151c` | 页面主底色 |
| | `--bio-surface` | `#131a22` | 次级区块、文档侧边栏底 |
| | `--bio-panel` | `#161d26` | 卡片、代码块头部、下拉浮层 |
| | `--bio-field` | `#0d1218` | 代码块正文、搜索输入框底 |
| **边框层** | `--bio-line` | `#26313d` | 默认分割线与卡片描边 |
| | `--bio-line-hover` | `#3a4b5c` | 悬停描边、高亮边框 |
| **文字层** | `--bio-text` | `#d8e2ec` | 主正文（不用纯白 `#fff`） |
| | `--bio-text-dim` | `#a9b8c6` | 次级正文、卡片描述 |
| | `--bio-muted` | `#7d8b9a` | 元信息、时间戳、目录次级项 |
| **品牌强调** | `--bio-accent` | `#4cc2ff` | 主按钮、链接、当前导航、关键指标 |
| | `--bio-accent-dim` | `#1d4a63` | 强调态浅底（如侧栏选中项、徽章底） |
| | `--bio-accent-border` | `#2a6a8c` | 强调态边框 |
| | `--bio-on-accent` | `#0b1117` | 实心主按钮上的深色文字 |
| **语义状态** | `--bio-ok` | `#5dd39e` | 已交付 / 通过 / Tip 提示框 |
| | `--bio-warn` | `#ffb454` | 注意事项 / Alpha 状态 / 工程免责提示 |
| | `--bio-error` | `#ff6b6b` | 危险提示 / 禁止事项 |
| **焦点环** | `--bio-focus-ring` | `rgba(76, 194, 255, 0.35)` | 交互控件键盘焦点环 |

### 2.2 浅色主题（文档阅读友好，`data-theme="light"`）

保持同一冷灰工程色相与品牌蓝，避免刺眼纯白与暖黄偏色：

| CSS Token | 色值 | 用途 |
| --- | --- | --- |
| `--bio-bg` | `#f7f9fc` | 页面主底色 |
| `--bio-surface` | `#eef2f7` | 侧边栏与区块底 |
| `--bio-panel` | `#ffffff` | 卡片与浮层底 |
| `--bio-field` | `#f1f5f9` | 代码块与输入框底 |
| `--bio-line` | `#d6dfe9` | 默认描边 |
| `--bio-line-hover` | `#b6c4d4` | 悬停描边 |
| `--bio-text` | `#141e29` | 主正文 |
| `--bio-text-dim` | `#3e4f62` | 次级正文 |
| `--bio-muted` | `#637385` | 辅助元信息 |
| `--bio-accent` | `#0284c7` | 浅色底下的高对比主强调蓝（AA 达标） |
| `--bio-accent-dim` | `#e0f2fe` | 浅色选中底 |
| `--bio-accent-border` | `#7dd3fc` | 浅色强调边框 |
| `--bio-on-accent` | `#ffffff` | 主按钮文字 |
| `--bio-ok` / `--bio-warn` / `--bio-error` | `#0f9d68` / `#c27803` / `#dc2626` | 浅色高对比状态色 |

> **主题持久化**：默认跟随用户上次选择（`localStorage['bio-site.theme']`），首次访问默认 `dark`（呼应 BiO 工程品牌），并提供头部一键切换；同时同步设置 `<html color-scheme="dark|light">`。

---

## 3. 字体与排版（Typography）

### 3.1 字体栈
- **正文 / 标题（Sans）**：
  `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`
- **代码 / 命令 / 数值（Mono）**：
  `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

### 3.2 字号与行高阶梯（Web & 文档适配）

| 角色 | Token | 桌面端字号 | 行高 | 字重 |
| --- | --- | --- | --- | --- |
| Hero 主标题 | `--text-hero` | `clamp(2rem, 4vw, 3rem)` | `1.15` | `600` |
| 页面/文档 H1 | `--text-h1` | `2rem` (32px) | `1.25` | `600` |
| 章节 H2 | `--text-h2` | `1.5rem` (24px) | `1.35` | `600` |
| 小节 H3 | `--text-h3` | `1.125rem` (18px) | `1.45` | `600` |
| 正文（Docs / Web） | `--text-body` | `1rem` (16px) | `1.7`（中）/ `1.65`（英） | `400` |
| 辅助 / 表格 / 导航 | `--text-sm` | `0.875rem` (14px) | `1.5` | `400` / `600` |
| 标签 / 脚注 / 元信息 | `--text-xs` | `0.75rem` (12px) | `1.4` | `400` / `600` |

> 字重遵循 `bio` 规范：以 **400 / 600** 为主，避免 800/900 过重黑体。

---

## 4. 布局、栅格与响应式断点

### 4.1 尺寸与容器
- **顶栏（Header）**：高度 `60px`，吸顶（`position: sticky; top: 0`），底部 `1px solid var(--bio-line)`。
- **官网主体容器**：最大宽度 `1200px`，左右内边距 `24px`（移动端 `16px`）。
- **文档页三栏布局（桌面端）**：
  - 左侧目录树（Sidebar）：`260px`（独立滚动）
  - 中间文档正文（Content）：最大阅读宽 `760px`（约 65–75 英文字符 / 38–42 中文字符，保证长文可读性）
  - 右侧本页大纲（On This Page TOC）：`220px`（吸顶，随滚动高亮当前章节）

### 4.2 响应式断点
- `>= 1200px`：文档三栏（左目录 + 正文 + 右 TOC），首页多列栅格。
- `768px – 1199px`：隐藏右侧 TOC，保留左目录 + 正文。
- `< 768px`（移动端）：左侧目录收进抽屉（Drawer），顶部提供「目录 / Menu」按钮；禁止出现横向滚动条（表格与代码块各自内部横向滚动）。

---

## 5. 核心组件规范

1. **顶部导航栏（Header）**：
   - 左侧：BiO 标识 + 简洁主导航（使用手册 / 开发者 / 路线图 / 合规）。
   - 右侧：语言切换（`中文 / EN`，保持当前页面同路径切换）+ 亮/暗主题切换 + GitHub 图标链接。
2. **文档提示框（Callout）**：
   - 支持 4 种语义：`note`（蓝）、`tip`（绿）、`warning`（琥珀黄）、`caution`（红）。
   - 必须带图标与文字标题（如 `NOTE` / `注意`、`WARNING` / `免责提示`），不得仅靠左侧色条区分。
3. **代码块（Code Block）**：
   - 显示语言标签与一键复制按钮（复制后显示 `已复制 / Copied` 反馈，1.5s 恢复）。
   - 命令行示例明确区分命令与输出。
4. **免责声明条（Disclaimer Banner）**：
   - 视觉克制但清晰（`--bio-warn` 左描边 + 暗底），不阻断阅读，提供直达 `/legal` 全文的链接。
5. **动效纪律**：
   - 仅用于悬停反馈、抽屉展开与主题切换（`120ms` / `180ms`，`ease-out`）；尊重 `prefers-reduced-motion: reduce`。
