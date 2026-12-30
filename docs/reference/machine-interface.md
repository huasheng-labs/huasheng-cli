# 机器接口

[hs 总览](../overview.md)　·　[English](machine-interface.en.md)

本页面讲的是从脚本、CI 和批量作业稳定使用 hs。交互使用和逐条命令详情见[命令参考](cli.md)。助手调用另见 [MCP 工具、项目号与作业句柄](../connect.md#助手能做什么)；仅对当前连接有效的 `job_id` 不是 CLI 的 `task`。

## JSON 输出

在支持的命令上使用 `--json`。常规查询在 stdout 输出一个 JSON 文档（可能跨多行），不是每行一条记录。例如：

```console
$ hs project show --json
{"pid": 123456789012345, "state": "READY", ...}
```

**以下命令的输出方式不同：**

- `hs chat watch --json` 跟踪运行时逐行输出事件（NDJSON）；工作流会话已经空闲时可能直接返回一个状态对象。
- `hs flow dev --json` 在 stdout 输出 `hs.flow.ready` 并保持前台运行。`hs flow shell <session-id>` 不支持 `--json`。
- `hs auth login --no-browser --json` 先在 stdout 输出一行 `hs.login_url`（含 `url` 和 `port`），等待用户在浏览器授权，再输出最终登录结果。应先读取事件，再单独解析最终文档。若远程浏览器无法打开回调地址，将完整地址粘贴回等待中的终端，或私下用 `hs auth login --code '<回调地址>'` 完成登录；不要记录或分享授权码。

**JSON 模式的命令错误**通常在 stderr 末尾输出一个错误文档（可能跨多行）。stdout 和 stderr 应分别读取：

```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "...",
    "retryable": true,
    "suggested_action": "retry",
    "next_command": "hs project show 123456789012345",
    "retry_after_ms": 42000
  }
}
```

- `suggested_action` 是 `login` · `topup` · `retry` · `null` 之一
- `next_command` 只在真有一条能照抄的命令时出现，pid 已填好
- `retry_after_ms`（`RATE_LIMITED`、`DAILY_LIMIT`、`RUN_CONCURRENCY_LIMIT` 和可重试的
  `PLAN_CONTINUATION_UNCERTAIN`）说多久后再试才有意义
- 用法错误（未知的命令、子命令或选项）也是 JSON，code 为 `UNKNOWN_COMMAND` 或 `INVALID_INPUT`，
  退出码为 `2`
- 本地已知有新版本时，JSON 对象（成功和错误）会附加 `update: {latest, command}`

`--json` 输出永不着色，即使标准错误是终端。

## 退出码

除 `0` 外的任何值都是失败，所以 `!= 0` 检查仍然有效。

| 码 | 含义 |
|---|---|
| `0` | 成功（包括 `hs help`）|
| `1` | 命令失败（见 `error.code`）|
| `2` | 用法错误：没有这个命令、子命令或选项 — 什么都没运行 |
| `4` | 仅 `hs make`：视频或其导出失败，或下面未列出的任何情况 |
| `5` | 远程命令：达到 `--deadline`；`wait`：在获得状态前达到截止时间（`DEADLINE_EXCEEDED`）；也包括 make 安全上限、停滞或无空闲任务槽；检查后再恢复 |
| `6` | 积分不足、需要会员资格、或今日额度已用尽：`INSUFFICIENT_POINTS`、`VIP_REQUIRED`、`DAILY_LIMIT`（`error.retry_at` 说何时重置）|
| `7` | 变更可能已发生也可能未发生（`WRITE_OUTCOME_UNKNOWN`、`CREATE_OUTCOME_UNKNOWN`、不可重试的 `*_UNCERTAIN`）：在重试前检查状态 |
| `8` | 需要人登录：`NO_CREDENTIAL`、`CREDENTIAL_EXPIRED`、`NOT_LOGGED_IN`、`CSRF_FAILED` |
| `9` | `ACCOUNT_RESTRICTED`：花生已限制此账号；重试无用 |
| `75` | 临时性：`RATE_LIMITED`、`NETWORK_ERROR`、`RUN_CONCURRENCY_LIMIT`、`STREAM_IDLE`、`STREAM_INTERRUPTED`、`DOWNLOAD_TIMEOUT`、`CLIP_BUSY`、`CALL_BUDGET_EXHAUSTED`（未发出）、可重试的 `HTTP_ERROR`、hs 续期会话后的 `NOT_LOGGED_IN`、以及同时带 `retryable:true` 和 `suggested_action: retry` 的 `*_UNCERTAIN` — 优先使用提供的续跑命令，否则稍后重试失败的操作（给出 `retry_after_ms` 时在那之后）|
| `130` | Ctrl-C 停止本地等待（`INTERRUPTED`）；花生上的任务未取消 |
| `143` | SIGTERM 停止本地等待（`INTERRUPTED`）；花生上的任务未取消 |

其他码上的 `retryable: true`（例如 `UPLOAD_FAILED` 或 `URL_UNREACHABLE`）意味着再试可能有用，
但其退出码仍是 `1`（`hs make` 里是 `4`）。

## 错误对象形状

标准错误上的每个错误都携带：

```typescript
{
  code: string;
  message: string;
  retryable: boolean;
  suggested_action: "login" | "topup" | "retry" | null;
  next_command?: string;        // 照抄就能继续的完整命令，pid 已填好；没有就不出现这个键
  retry_after_ms?: number;       // RATE_LIMITED / DAILY_LIMIT / RUN_CONCURRENCY_LIMIT 时多久后再试有意义
  request?: Record<string, unknown>; // 可选诊断信息，不保证固定字段
}
```

`request` 用于内部诊断，可能缺失；脚本不应依赖它。

## 任务与恢复

返回结果中的 `task` 字段标识花生上的任务，
例如 `export:<task_id>`、`video:<run_id>`、`run:<run_id>`、`op:<id>` 或 `flow:<task_id>`。
原样传给 `hs task wait <task>` 或 `hs task stop <task>`。

```bash
hs task wait export:<task_id> --deadline 60 --json
hs task stop run:<run_id>
```

`hs task wait <task>` 只读取。任务在截止时间仍在运行是正常结果（`timed_out: true`、
`still_running: true`、退出 0）。`needs_action: true` 意味着继续等待无用：先检查其 `next_command` 再操作。

## 并行运行多个视频

一个驱动程序可以并行运行多个视频，用 `--pid` 为每个命名：

```bash
export HS_PID_REQUIRED=1
hs project create --script @a.txt --json
hs wait --pid 123456789012345 --deadline 60 --json
```

- 设置 `HS_PID_REQUIRED=1`。没有它，缺失的 `--pid` 会回退到 `hs use` 记住的视频，这在批处理中
  会悄悄把命令指向错误的视频。
- hs 会协调同一账号的请求。额度或等待时间耗尽仍可能失败。`HS_RATE_LIMIT_WAIT` 限制等待时间（默认 900 秒）。
- 今日新视频额度（`DAILY_LIMIT`）和积分余额被每个视频共享。

完整指南见 `hs help batch`。

## 环境变量

| 变量 | 含义 |
| :--- | :--- |
| `HS_CREDENTIALS_FILE=<path>` | 登录态保存位置。默认 `~/.hs/credentials.json` |
| `HS_STATE_FILE=<path>` | `hs use` 保存 pid 的位置。默认 `~/.hs/state.json` |
| `HS_PID_REQUIRED=1` | 忽略记住的 pid：针对项目的命令必须显式指定项目号 |
| `HS_PROGRESS=1` | 在 stderr 上发出带版本的 `hs.progress` JSON 事件：make 进度，以及任何命令中等待账号额度超过 5 秒的情况 |
| `HS_RATE_LIMIT_WAIT=<secs>` | 命令等待账号额度的时长。默认 900；`0` 立即失败并返回 `RATE_LIMITED` |
| `NO_COLOR=1` 或 `--no-color` | 纯文本。输出不是终端时已经如此 |

完整列表见 `hs help env`。

## `hs make` 的约定

- 新建或找回视频时，`hs make --json` 在 **stderr** 输出一行 `hs.created`，含 `pid` 和 `resume`，无需设置 `HS_PROGRESS=1`。已有 `--pid` 的续跑不会再次创建。未加 `--json` 时是给人看的提示，不是 JSON 事件。
- 如果在导出阶段收到 `hs.export_started`，保存最新的 `resume`：用现有导出任务续跑，不要重新制作视频或再提交导出。`hs export --no-wait --json` 则把任务收据作为最终结果写入 **stdout**。
- `--json` 模式下，stdout 是最终结果或为空；早期错误查看 stderr 的 `error` 及存在时的 `pid`、`resume`。如果有 `pid`，不要重跑创建命令。若创建结果不明且没有 `pid`，先检查 `hs project ls`。
- 退出码 `5` 不只代表超时。`FLOW_INPUT_REQUIRED` 要先根据 `error.next_command` 回答工作流问题或处理卡片，再执行 `resume`。截止时间、停滞、无空闲任务槽或安全上限则应先检查项目和额度，再决定是否续跑。

没有可见变化时，`hs make` 会在 `--stall-timeout` 后以 `MAKE_STALLED` 停下（默认 1800 秒，0 表示关闭这项检查）。实时进度可以延长这段等待，但最多到上次可见变化后的 3× `--stall-timeout`。这和限制总时长的 `--deadline` 是两件事。

## 控制流规则

1. 不要依赖确认弹窗。`hs help commands` 中标记为「花费/发布/删除」的命令可能
   花费积分、公开发布或永久删除：**在运行它们之前**与人确认。在支持报价的命令上，`--estimate` 显示价格
   且不改变任何东西。
2. `applied: false` 意味着分镜操作仍在运行，不是失败了；先检查其 `next_command` 再操作。
3. `hs wait` 或 `hs task wait <task>` 的 `timed_out: true` 意味着再调用一次。

更多示例见 `hs help json`、`hs help errors` 和 `hs help batch`。
