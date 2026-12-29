# 制作地图分镜

[English](atlas.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe atlas`

把本地空间数据和镜头设置编译成自包含的 HTML，可离线预览或交给网页录制。

## 何时使用

需要平面地图、旋转地球或立体地形时使用。用图层字段、配色、时间和镜头表达主题。

- **执行位置** 沙箱内
- **导演入口** 使用沙箱命令 `atlas`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples atlas --scope script` 查看脚本。只选一个入口。
- **检查命令** `atlas build --help`
- **TypeScript SDK（工作流插件和导演的 Bun 脚本）** `huasheng-flow-sdk/runtime` · `atlas`
- **输入** 缺少地图数据时先看 capabilities describe geo。用 scene.json 或标准输入 - 提供场景。layers 按顺序引用本地 GeoJSON 或 Geo 格网。矢量可用 rows、time、value 关联指标。文件路径相对场景目录，内联场景相对当前目录。
- **输出** 在已有目录写入新的 HTML 文件，返回尺寸、时长、帧率、版本和各层数量。map 叠加矢量与格网，globe 展示点线，relief 展示高程格网。
- **费用** 本地构建不扣点。另行录制视频按秒计费，见 capabilities describe html-to-video。

只使用完整且版本一致的数据。页面内包含图层数据，应放在独立目录，脚本和输入文件留在目录外。录制前核对画面、层数、数量与时长。

## 示例

用 features.geojson 生成八秒地图。缺少文件时先看 capabilities describe geo

```sh
mkdir -p site
printf '%s\n' '{"view":"map","durationMs":8000,"layers":[{"source":"features.geojson"}]}' | atlas build - --out site/index.html --json
```

导演沙箱脚本 · 准备 features.geojson（取数见 capabilities describe geo）和空的 site 目录，运行 bun --no-install ./map.ts

```ts
import { atlas } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const page = await atlas.build({
    scene: { view: 'map', layers: [{ source: 'features.geojson' }], durationMs: 8000,
      camera: [{ atMs: 0, zoom: 1 }, { atMs: 8000, zoom: 1.4 }] },
    out: 'site/index.html',
  })
  console.log(page.out, page.durationMs, page.layers)
}
```

仅用于工作流插件代码 · 插件从项目工作区读取 scene.json 和相邻数据文件，写入已建好的 site 目录

```ts
import { join } from 'node:path'
import { atlas } from 'huasheng-flow-sdk/runtime'

export function buildShot(signal: AbortSignal) {
  const dir = process.env.CLAUDE_PROJECT_DIR
  if (!dir) throw new Error('Missing project directory')
  return atlas.build({ scene: join(dir, 'scene.json'), out: join(dir, 'site/index.html') }, { signal })
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-atlas/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-atlas
description: "需要平面地图、旋转地球或立体地形时使用。用图层字段、配色、时间和镜头表达主题。"
---

使用沙箱命令 `atlas`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples atlas --scope script` 查看脚本。只选一个入口。
用 `capabilities describe atlas --lang zh` 核对用法，旧版没有目录时查 `command -v atlas` 和 `atlas build --help`。入口缺失或无权限时说明原因并停止。
先检查本地数据和字段，需要取数时查 capabilities describe geo。用 atlas build 生成页面并预览，核对完整性。仅在需要视频且预算允许时选择一个录制入口，禁止重复录制。
```
