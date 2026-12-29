# 查询积分余额

[English](point-balance.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe point-balance`

在批量制作前读取项目所属用户的可用积分。

## 何时使用

准备批量执行付费操作且需要核对预算时使用。有本次检查结果时跳过。

- **执行位置** 花生平台
- **导演入口** 使用会话已开放的工具 `get_point_balance`。
- **TypeScript SDK（仅限工作流插件代码）** `huasheng-flow-sdk` · `getPointBalance`
- **输入** 空对象，身份取自项目上下文。
- **输出** total_remain 是可用余额。
- **费用** 只读查询，不扣积分。

查询失败表示余额未知。不要轮询或据此推断余额为零。

## 示例

仅用于工作流插件代码 · 读取余额

```ts
import { getPointBalance } from 'huasheng-flow-sdk'

export async function readBalance(signal?: AbortSignal) {
  const { total_remain } = await getPointBalance({}, { signal })
  return total_remain
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-point-balance/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-point-balance
description: "准备批量执行付费操作且需要核对预算时使用。有本次检查结果时跳过。"
---

使用会话已开放的工具 `get_point_balance`。
用 `capabilities describe point-balance --lang zh` 核对用法，旧版没有目录时查本次会话的工具说明。入口缺失或无权限时说明原因并停止。
查询一次余额。失败时余额未知，不要轮询。余额不足或预算不确定时先说明情况，暂停后续付费操作。
```
