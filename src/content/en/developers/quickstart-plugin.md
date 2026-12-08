---
title: Writing Your First Plugin
description: Build a BiO service plugin using @building-in-one/bio-sdk, declare PluginManifest, and distribute it via ~/.bio/plugins
order: 2
updated: "2026-12-08"
---

# Writing Your First Plugin

Based on `examples/bio-example-hello-plugin`, this guide walks through creating a compliant BiO plugin in minutes and distributing it to external user workspaces.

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

## 5. External Plugin Distribution (`~/.bio/plugins`)

External third-party or local plugins can be installed directly into the user plugin directory (`~/.bio/plugins` on POSIX, `%APPDATA%\BiO\plugins` on Windows, or overridden via `BIO_PLUGINS_DIR`) without modifying the host repository (`bio plugin` CLI subcommands are implemented on `main`, requiring running from source or waiting for the next npm release after `0.1.0`):

```bash
bio plugin install ./path/to/my-plugin
bio plugin install @your-org/bio-plugin-hello
bio plugin list
bio plugin update
bio plugin remove bio-plugin-hello
```

Inside the web workbench, users can also inspect active plugins, search the in-app **Plugin Catalog**, and trigger online updates/rollbacks via `@building-in-one/bio-updater`.

> [!TIP]
> To contribute Ribbon commands, 3D viewport scenes (`SceneProvider` via `@building-in-one/bio-viewport`), or UI panels to the web workbench, add `client: './client/index.js'` to your manifest and export a default `apply(api)` function. (Note: `@building-in-one/bio-viewport` and `@building-in-one/bio-command` are workspace packages on `main`, not yet published to npm; `@building-in-one/bio-sdk` is published as `0.1.0` on npm.)
