---
title: Writing Your First Plugin
description: Build a minimal BiO service plugin using @building-in-one/bio-sdk, declare PluginManifest, and load it in the host
order: 2
updated: "2026-11-30"
---

# Writing Your First Plugin

Based on `examples/bio-example-hello-plugin`, this guide walks through creating a compliant BiO plugin in minutes.

## 1. Declare the SDK Dependency

Your plugin's `package.json` only needs `@building-in-one/bio-sdk`:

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

## 2. Implement a `Service` & Augment `PluginContext`

Extend `Service`, declare injected dependencies via `static inject`, and register your service slot on `PluginContext`:

```ts
import { Service } from '@building-in-one/bio-sdk'
import type { ChangePayload, PluginContext } from '@building-in-one/bio-sdk'

export class HelloService extends Service {
  static inject = ['bio']

  readonly received: ChangePayload[] = []

  constructor(ctx: PluginContext) {
    super(ctx, 'hello')

    // Listeners are automatically disposed when the plugin unloads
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

## 3. Declare `PluginManifest`

`PluginManifest` lets the host perform topological sorting and contract version checks before loading implementation code:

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

Key manifest fields:

- **`capabilities`**: Human-readable capability tags for discovery and indexing.
- **`provides`**: Machine-facing service slot names exposed on `ctx`.
- **`requires` vs `recommends`**: Missing `requires` fails loading; missing `recommends` degrades gracefully with diagnostics.

## 4. Load & Test Locally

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
> To contribute Ribbon commands or UI panels to the web workbench, add `client: './client/index.js'` to your manifest and export a default `apply(api)` function.
