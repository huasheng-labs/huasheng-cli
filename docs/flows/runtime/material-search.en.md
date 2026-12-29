# Search for footage

[简体中文](material-search.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe material-search`

Find candidate clips by scene description and narration length.

## When to use it

Use when a shot lacks footage and existing assets are suitable. Skip for a user-selected asset.

- **Runs on** Huasheng platform
- **Director** Prefer `search_clip_videos` and perform each operation once. If the step is absent, use the tools exposed in this session `material_search`.
- **TypeScript SDK (Flow plugin code only)** `huasheng-flow-sdk` · `materialSearch`
- **Input** Describe the scene in query. Optionally supply duration_ms and requirement.
- **Output** candidates contains descriptions, durations, video and preview URLs.
- **Cost** Search is billed per request. Check the request count and budget before a batch.

URLs for personal uploads expire. Refine an empty search before retrying.

## Examples

Flow plugin code only · After budget approval, find a rainy street for six seconds of narration

```ts
import { materialSearch } from 'huasheng-flow-sdk'

export async function findFootage(signal?: AbortSignal) {
  const { candidates } = await materialSearch({ query: 'rainy city street', duration_ms: 6000 }, { signal })
  return candidates
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-material-search/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-material-search
description: "Use when a shot lacks footage and existing assets are suitable. Skip for a user-selected asset."
---

Prefer `search_clip_videos` and perform each operation once. If the step is absent, use the tools exposed in this session `material_search`.
Check `capabilities describe material-search --lang en`. Without the catalog, check the current tool descriptions. If the entry or access is missing, explain and stop.
Search is billed per request. Check the request count and budget before a batch.
Check approval and budget first. Reconcile uncertain results before retrying.
Check relevance, duration and duplicate use. Keep references to selected clips only.
```
