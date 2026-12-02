---
title: 编写第一个 BiO 插件
description: 基于 @building-in-one/bio-sdk 创建最小服务插件、声明 PluginManifest 并接入宿主运行时
order: 2
updated: "2026-11-30"
---

# 编写第一个 BiO 插件

本指南基于主仓库中的 `examples/bio-example-hello-plugin`，带你用最少代码跑通一个符合 BiO 契约的插件。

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

> [!TIP]
> 如需向前端 3D 工作台贡献面板或 Ribbon 命令，可在 `PluginManifest` 中增加 `client: './client/index.js'` 并默认导出 `apply(api)` 注册 UI 槽位。
