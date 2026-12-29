# Check the points balance

[简体中文](point-balance.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe point-balance`

Read the project owner's available points before batch production.

## When to use it

Use to check the budget before a paid batch. Skip if already checked for this batch.

- **Runs on** Huasheng platform
- **Director** Use the tools exposed in this session `get_point_balance`.
- **TypeScript SDK (Flow plugin code only)** `huasheng-flow-sdk` · `getPointBalance`
- **Input** An empty object. The project provides the account context.
- **Output** total_remain gives the available balance.
- **Cost** Read-only. No points are deducted.

A failed query leaves the balance unknown. Avoid polling or treating failure as a zero balance.

## Examples

Flow plugin code only · Read the balance

```ts
import { getPointBalance } from 'huasheng-flow-sdk'

export async function readBalance(signal?: AbortSignal) {
  const { total_remain } = await getPointBalance({}, { signal })
  return total_remain
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-point-balance/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-point-balance
description: "Use to check the budget before a paid batch. Skip if already checked for this batch."
---

Use the tools exposed in this session `get_point_balance`.
Check `capabilities describe point-balance --lang en`. Without the catalog, check the current tool descriptions. If the entry or access is missing, explain and stop.
Check once. Treat errors as unknown and avoid polling. Explain any shortfall or uncertainty and pause further paid work.
```
