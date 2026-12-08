---
title: 编写第一个 BiO 插件
description: 基于 @building-in-one/bio-sdk 创建最小服务插件、声明 PluginManifest 并通过 ~/.bio/plugins 分发安装
order: 2
updated: "2026-12-08"
---

# 编写第一个 BiO 插件

本指南基于主仓库中的 `examples/bio-example-hello-plugin`，带你用最少代码跑通一个符合 BiO 契约的插件，并说明如何分发到外部用户插件目录。

## 1. 声明包依赖

在你的插件 `package.json` 中，只需要引入 `@building-in-one/bio-sdk`：

```json
{
  "name": "@your-org/bio-plugin-hello",
  "version": "0.1.0",
  "type": "module",
  "exports": {
    ".": "./dist/index.js"
  },
  "dependencies": {
    "@building-in-one/bio-sdk": "^0.1.0"
  }
}
```

## 2. 编写服务类与类型扩展

继承 SDK 导出的 `Service`，用 `static inject` 声明依赖的服务槽位，并通过 TypeScript 模块扩展将你的服务挂到 `PluginContext` 上：

```ts
import { Service } from '@building-in-one/bio-sdk'
import type { ChangePayload, PluginContext } from '@building-in-one/bio-sdk'

export class HelloService extends Service {
  static inject = ['bio']

  readonly received: ChangePayload[] = []

  constructor(ctx: PluginContext) {
    super(ctx, 'hello')

    // 响应跨专业变更事件；dispose 时宿主会自动清理监听
    ctx.on('element.changed', (payload) => {
      this.received.push(payload)
    })
  }

  greet(name: string): string {
    return `Hello, ${name} (contract ${this.ctx.bio.contractVersion})`
  }
}

declare module '@building-in-one/bio-sdk' {
  interface PluginContext {
    hello?: HelloService
  }
}
```

## 3. 定义插件清单（`PluginManifest`）

在组合装配时，宿主通过 `PluginManifest` 在不加载实现代码前就能完成拓扑排序与契约版本检查：

```ts
import type { PluginManifest } from '@building-in-one/bio-sdk'

export const manifest: PluginManifest = {
  id: 'bio-plugin-hello',
  entry: '@your-org/bio-plugin-hello',
  name: 'Hello Plugin',
  sdkRange: '^0.1.0',
  trustLevel: 'community',
  capabilities: ['demo.greet'],
  provides: ['hello'],
  requires: [],
  recommends: [],
}
```

关键字段区别：

- **`capabilities`**：面向人阅读与检索的能力标签（如 `struct.solver`）。
- **`provides`**：面向机器的服务槽位名（如 `hello`、`structSolvers`），供其他插件在 `inject` 中依赖。
- **`requires` vs `recommends`**：硬依赖缺失会导致装载失败；软依赖缺失则降级运行并记录诊断说明。

## 4. 在测试中加载验证

```ts
import { createHost } from '@building-in-one/bio-sdk'
import { HelloService } from './index.js'

const host = createHost({ pluginRoot: process.cwd() })
await host.start()
host.use(HelloService)

console.log(host.ctx.hello?.greet('BiO'))
await host.stop()
```

## 5. 外部插件安装与分发（`~/.bio/plugins`）

第三方或本地开发的外部插件无需修改宿主源码即可安装到跨平台用户插件目录（POSIX 默认 `~/.bio/plugins`、Windows 默认 `%APPDATA%\BiO\plugins`，可通过 `BIO_PLUGINS_DIR` 覆盖；`bio plugin` CLI 子命令已在 `main` 分支实现，需从源码运行或等待 `0.1.0` 之后的下一版 npm 发布）：

```bash
bio plugin install ./path/to/my-plugin
bio plugin install @your-org/bio-plugin-hello
bio plugin list
bio plugin update
bio plugin remove bio-plugin-hello
```

在 Web 工作台中，用户也可以通过紧凑设置对话框检索 **插件目录**，并经由 `@building-in-one/bio-updater` 执行在线更新与快照回滚。

> [!TIP]
> 如需向前端工作台贡献 Ribbon 命令、三维视口场景（通过 `@building-in-one/bio-viewport` 注册 `SceneProvider`）或 UI 面板，可在 `PluginManifest` 中增加 `client: './client/index.js'` 并默认导出 `apply(api)`。（注：`@building-in-one/bio-viewport` 与 `@building-in-one/bio-command` 为 `main` 分支工作区包，尚未发布至 npm；`@building-in-one/bio-sdk` 当前已在 npm 发布 `0.1.0`。）
