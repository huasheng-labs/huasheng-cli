# 检索视频素材

[English](material-search.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe material-search`

按画面描述和配音时长找候选视频。

## 何时使用

分镜缺少合适画面且可用现有素材时使用。用户已指定素材时跳过。

- **执行位置** 花生平台
- **导演入口** 优先用工作流步骤 `search_clip_videos`，同一操作只执行一次。缺少该步骤时使用会话已开放的工具 `material_search`。
- **TypeScript SDK（仅限工作流插件代码）** `huasheng-flow-sdk` · `materialSearch`
- **输入** 用 query 描述画面，可传 duration_ms 和 requirement 限制时长和内容。
- **输出** candidates 包含画面描述、时长、视频和预览地址。
- **费用** 素材检索按请求次数计费，批量处理前核对实际请求数和预算。

本人上传素材的临时地址会过期。无结果时调整描述，避免原样重试。

## 示例

仅用于工作流插件代码 · 确认预算后为六秒旁白检索雨中的街道

```ts
import { materialSearch } from 'huasheng-flow-sdk'

export async function findFootage(signal?: AbortSignal) {
  const { candidates } = await materialSearch({ query: 'rainy city street', duration_ms: 6000 }, { signal })
  return candidates
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-material-search/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-material-search
description: "分镜缺少合适画面且可用现有素材时使用。用户已指定素材时跳过。"
---

优先用工作流步骤 `search_clip_videos`，同一操作只执行一次。缺少该步骤时使用会话已开放的工具 `material_search`。
用 `capabilities describe material-search --lang zh` 核对用法，旧版没有目录时查本次会话的工具说明。入口缺失或无权限时说明原因并停止。
素材检索按请求次数计费，批量处理前核对实际请求数和预算。
执行前确认授权和预算。结果不明时先核对，避免重复扣费。
获取候选，核对内容、时长和重复使用情况。只保留选中的素材引用。
```
