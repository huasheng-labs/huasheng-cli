# 查询地理数据

[English](geo.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe geo`

从当前项目可用的目录中发现数据集，读取要素、栅格和关联记录。

## 何时使用

需要确定数据覆盖范围、查属性、采样或给地图准备数据时使用。已有完整本地文件时可直接用 Atlas。

- **执行位置** 花生平台
- **导演入口** 使用沙箱命令 `geo`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples geo --scope script` 查看脚本。只选一个入口。
- **检查命令** `geo --help`
- **TypeScript SDK（工作流插件和导演的 Bun 脚本）** `huasheng-flow-sdk/runtime` · `geo`, `createGeo`
- **输入** 在导演 Bash 或插件处理函数中查询。先用 datasets 找 ID，用 dataset 查看字段、档位、时间和波段。坐标按 WGS84 经度、纬度填写，bbox 顺序为西、南、东、北。
- **输出** features 导出 GeoJSON，rows 读取关联记录。samples 逐点取值，grid 输出指定尺寸的 JSON 格网，pixels 保存原生 GeoTIFF 和掩膜。用 --out 保存数据，--json 便于解析回执。
- **费用** 当前读取不扣点，平台记录用量。查看帮助不会发起读取。

datasets 按 next_cursor 续查。features、rows 带 has_previous 或非空 next_cursor 时只是部分数据。制图前用 --out 从第一页完整导出，检查退出码和数量，再看 capabilities describe atlas。多次读取沿用同一 version，版本变化时重新获取整组数据。大范围按空间分区或用 SDK 分批读取。

## 示例

查目录并检查导出参数

```sh
geo datasets --kind vector --limit 5 --json
geo features --help
```

用目录中的矢量 ID 和版本替换变量，导出一个窗口

```sh
geo dataset "$ID" --version "$VERSION" --json
geo features "$ID" --bbox 120,30,121,31 --version "$VERSION" --out features.geojson --json
```

导演沙箱脚本 · 保存为 discover.ts，用 bun --no-install ./discover.ts 查看一页目录

```ts
import { geo } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const page = await geo.listDatasets({ limit: 5 })
  console.log(page.version, page.datasets.map(d => [d.id, d.kind]), page.status)
}
```

仅用于工作流插件代码 · 处理函数按批读取矢量并响应取消

```ts
import { createGeo } from 'huasheng-flow-sdk/runtime'

export async function countFeatures(id: string, version: string, signal: AbortSignal) {
  const client = createGeo({ signal })
  let count = 0
  for await (const page of client.readFeatureBatches(id, { version, bbox: [120, 30, 121, 31], geometry: 'none' })) {
    count += page.features.length
  }
  return count
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-geo/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-geo
description: "需要确定数据覆盖范围、查属性、采样或给地图准备数据时使用。已有完整本地文件时可直接用 Atlas。"
---

使用沙箱命令 `geo`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples geo --scope script` 查看脚本。只选一个入口。
用 `capabilities describe geo --lang zh` 核对用法，旧版没有目录时查 `command -v geo` 和 `geo --help`。入口缺失或无权限时说明原因并停止。
先用 geo datasets 核实 ID 和版本，再按需执行 geo <操作> --help。只输出数量、版本和文件名。检查分页、覆盖范围和无效像元。数据不完整时先解决缺口，再交给 Atlas。
```
