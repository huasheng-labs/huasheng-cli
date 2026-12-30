# 错误码参考

[hs 总览](../overview.md)　·　[English](errors.en.md)

错误码是 `--json` 输出中 `error.code` 携带的值。退出码列在[机器接口](machine-interface.md#退出码)。
内置参考见 `hs help errors`。也可请 [MCP 助手](../connect.md#助手能做什么)查看项目或任务。写入结果不明时，把原项目号或任务收据交给助手，只查状态，不要再次提交。

## 登录（退出码 8）

| 码 | 含义 | 怎么办 |
|---|---|---|
| `NO_CREDENTIAL` | 未登录 | `hs auth login` |
| `CREDENTIAL_EXPIRED` | 会话过期 | `hs auth login` |
| `NOT_LOGGED_IN` | 花生说你已退出登录 | `hs auth login` |
| `CSRF_FAILED` | 会话令牌不匹配 | `hs auth login` |

## 积分（退出码 6 — 充值、订阅或等待）

| 码 | 含义 | 怎么办 |
|---|---|---|
| `INSUFFICIENT_POINTS` | 积分不足 | 用 `hs account` 检查余额 |
| `VIP_REQUIRED` | 需要会员资格或充值；启动视频时余额为零也返回此码 | 充值或订阅 |
| `DAILY_LIMIT` | 今日新视频额度已用尽；`error.retry_at` 说何时重置 | 等到 `retry_at` |

## 临时失败（通常退出 75）

如有 `retry_after_ms`，至少等待这么久。若已经创建项目或任务，使用其恢复命令，不要重复创建。

| 码 | 含义 |
|---|---|
| `RATE_LIMITED` | 账号额度暂时用尽；hs 已等待至多 `HS_RATE_LIMIT_WAIT` |
| `RUN_CONCURRENCY_LIMIT` | 没有空闲任务槽；等待已有任务结束。`hs make` 遇到此码退出 5 而不是 75。 |
| `NETWORK_ERROR` | 无法连接或完成读取。检查网络；如有任务收据，按收据续跑。 |
| `STREAM_IDLE` / `STREAM_INTERRUPTED` | 实时推送断连 |
| `DOWNLOAD_TIMEOUT` | 文件下载超时 |
| `CLIP_BUSY` | 该分镜繁忙 — 稍后再试 |
| `CALL_BUDGET_EXHAUSTED` | 调用预算时间不足；什么都没发送 |
| `HTTP_ERROR`（可重试）| 花生返回可重试的临时错误 |
| `NOT_LOGGED_IN`（suggested_action 为 `retry`）| hs 已续期会话 |
| `PLAN_CONTINUATION_UNCERTAIN`（可重试）| 已批准并发送；hs 仍在观察生产是否启动 |

## 不安全重复（退出码 7 — 先检查状态）

| 码 | 含义 | 怎么办 |
|---|---|---|
| `WRITE_OUTCOME_UNKNOWN` | 变更已发送但未收到回复 | 检查 `hs project ls` / `hs project show`，然后决定 |
| `CREATE_OUTCOME_UNKNOWN` | 创建未确认且视频不在近期列表中 | 检查 `hs project ls`；永远不要重新运行原始命令 |
| `*_UNCERTAIN`（不可重试）| 操作可能已经生效 | 先检查对应项目、对话或已保存的收据。看清 `next_command` 再决定；它可能是写入动作而非查询 |

## 账号受限（退出码 9）

| 码 | 含义 | 怎么办 |
|---|---|---|
| `ACCOUNT_RESTRICTED` | 花生已限制此账号；重试无用 | 联系花生客服 |

## 访问权限

| 码 | 含义 |
|---|---|
| `NO_PERMISSION` | 不是你的视频 — 能看不代表能改 |
| `PROJECT_NOT_FOUND` | 没有这个视频，或它不是你的 |

## 时机不对

| 码 | 含义 |
|---|---|
| `NOT_READY_TO_CONFIRM` / `NOT_READY_TO_EXPORT` / `NOT_PAUSED` / `NOTHING_RUNNING` | 在错误的项目状态下发出命令 |
| `VOICE_CHANGING` | 花生仍在工作；换声音未开始 — 等待后再试 |
| `VOICE_LOCKED` | 由你自己的录音配音：没有声音可换 |
| `VOICE_CHANGE_FAILED` | 换声音停在分镜缺少配音 — 检查 `hs clip ls` |
| `FOOTAGE_NOT_READY` | 你的上传仍在处理 — 用 hs 打印的 id 重试 |

## 该视频不支持

| 码 | 含义 |
|---|---|
| `STANDARD_PROJECT_ONLY` | 工作流视频；该命令只对标准版视频有效（退出 1 或 2）|
| `FLOW_PROJECT_ONLY` | 标准版视频；该命令只对工作流视频有效（退出 1 或 2）|
| `VIEW_NOT_FOUND` | `hs host rpc --view <view_id> --body <json>` / `hs host call --view <view_id> --name <tool>`：该卡片不再打开 — `hs host views` 列出打开的卡片 |
| `VIEW_CALL_NOT_FOUND` | `hs host call --view <view_id> --name <tool>`：卡片调用已消失；开始新调用 |
| `NOT_BACKGROUNDABLE` | 此工作流会话不允许后台任务 |
| `UNSUPPORTED_PROJECT` | 用已淘汰的经典工作流制作 — 在网站上打开 |

## 你的输入

| 码 | 含义 |
|---|---|
| `INVALID_INPUT` | 不是有效值（message 说允许什么）；未知选项时退出 2 |
| `UNKNOWN_COMMAND` | 没有这个命令或子命令（退出 2）|
| `NOT_RETRYABLE` | `hs chat retry` 只能帮等待超时的视频 |
| `ANSWER_REJECTED` | 花生两次拒绝回答；问题仍然打开 |
| `CLIP_NOT_FOUND` / `CANDIDATE_NOT_FOUND` / `MOTION_NOT_FOUND` | 没有这个分镜、候选或动效 |
| `UNKNOWN_SETTING` / `UNKNOWN_VOICE` / `VOICE_DELETED` / `BGM_NOT_FOUND` | 没有这个样式项 |
| `MATERIAL_NOT_FOUND` / `SNAPSHOT_NOT_FOUND` / `FOLDER_NOT_FOUND` | 找不到相应素材、历史版本或文件夹；先核对 ID |
| `FOLDER_NOT_EMPTY` | 文件夹存在且不为空；先移走其中的素材，再删除空文件夹 |
| `FILE_TOO_LARGE` / `AUDIO_TOO_LONG` | 文件或音频超出限制 |
| `PRONUNCIATION_UNSUPPORTED` | 该声音不支持读音设定 |
| `INVALID_TASK_ID` | 不是 hs 打印的任务句柄（`export:…` `video:…` `flow:…` `run:…` `op:…`）|
| `TASK_NOT_FOUND` | 该视频没有这个任务，或其本地记录已过期 |
| `TASK_NOT_STOPPABLE` | 已发送的变更无法停止；先等它完成，再决定是否用 `hs history undo` 撤销 |
| `TASK_NOT_READY` | 工作流后台任务刚启动；几秒后再停 |

## 花生工作区

| 码 | 含义 | 怎么办 |
|---|---|---|
| `SANDBOX_START_FAILED` | 花生无法启动该视频的工作区；什么都没变 | 再运行同一条命令（退出 1，可重试）|
| `PLUGIN_LOAD_FAILED` | 该视频的工作流无法加载；在其作者修好之前重试无用 | 等待工作流作者 |
| `SANDBOX_TEMPLATE_MISSING` | 工作区模板不可用 | 联系花生客服 |
| `WRONG_ENVIRONMENT` | 该视频属于另一个花生站点 | 使用连接到那个站点的 hs |

## 工作流开发与发布

| 码 | 含义 | 怎么办 |
|---|---|---|
| `FLOW_NOT_FOUND` | 库中、你的、或 `--dir` 下都没有这个工作流 | 检查 `hs flow ls` 或 `--dir` |
| `FLOW_NOT_LISTED` | 该工作流是你的，但还没有机审通过的版本（审核中或没通过）| `hs flow show <id>` 看状态；等机审通过，或修改后重新发布 |
| `FLOW_VERSION_NOT_USABLE` | `--new-version`：新版本不能用来建项目（还在检查中、审核失败，或没有新版本） | 等新版本机审通过，或去掉 `--new-version` 用公开版本 |
| `FLOW_INPUT_REQUIRED` | 工作流问题或卡片需要用户操作，`hs make` 停止（退出 5） | 在项目页面或按 `error.next_command` 回答或处理卡片，然后执行 `resume` |
| `FLOW_LOCK_OUTDATED` | 依赖锁与项目清单不一致 | 按项目预期依赖同步 `bun.lock` 后重试；无需添加无关依赖 |
| `FLOW_PACK_INVALID` | 包有机器审核拒绝的错误 | 修复列出的问题后重新打包 |
| `FLOW_ARCHIVED` | 工作流已被 `hs flow rm <id>` 删除；误删请联系花生恢复 | — |
| `FLOW_BUSY` | 另一个进程、dev 会话或引擎持有此工作流或项目目录 | 等待或停止它，然后重试 |
| `FLOW_SESSION_ENDED` | 那个 dev 会话不再运行 | 用正在运行的 `hs flow dev` 的 shell 命令 |
| `FLOW_PACK_CONFIG` | 打包配置、选入文件或构建声明不正确 | 按 message 修复字段、文件选择或构建步骤，再打包 |
| `FLOW_RUNTIME_MISSING` | 缺少项目清单或本地指定的预览镜像 | 按提示恢复清单、重建缺失的预览镜像或改用已发布的运行时 |
| `FLOW_HS_UPGRADE_REQUIRED` | 项目钉住的运行时来自更新的 hs 版本 | 运行 `hs upgrade`，然后重试 |
| `FLOW_RUNTIME_UPGRADE_REQUIRED` | 项目的运行时 pin 对 dev 来说太旧 | 运行 `hs flow upgrade` |
| `FLOW_ENGINE_UNSUPPORTED` | 本机没有私有工作流引擎 | 云端工作流命令仍可用；本地 dev 需要 macOS 13+ 或 Windows x64 带 WSL 2 |
| `FLOW_ENGINE_SETUP_REQUIRED` | Windows 需要先开启虚拟化支持（WSL 2）| 启用 WSL 2 |
| `FLOW_ENGINE_DOWNLOAD` | 下载中断、校验失败或镜像格式不支持 | 中断或损坏时重试；如提示无法读取格式，升级 hs |
| `FLOW_ENGINE_DISK_FULL` | 引擎磁盘已满 | 释放 `~/.hs` 下的空间 |
| `FLOW_ENGINE_FAILED` / `FLOW_ENGINE_CONFIG` | 引擎失败或无法读取指定的配置 | 按 message 检查配置或日志（如有） |
| `FLOW_ENGINE_SHARES` / `FLOW_ENGINE_PATH_TOO_LONG` | 共享目录太多或真实路径太长 | 减少共享父目录，或按提示使用较短的实际数据目录；软链不会缩短真实路径 |
| `FLOW_INITIALIZATION_UNCERTAIN` | `dev` 在提交首个简介时被中断 | 用 `next_command` 重开（不带 `--script`），检查对话，缺失时发送简介 |
| `FLOW_PUBLISH_UNCERTAIN` | 发布写入可能已经成功 | 按输出的恢复命令（通常为带原目录或工作流 ID 的 `hs flow publish --resume`）对账；不要直接重新发布 |
| `FLOW_SERVER_UPGRADE_REQUIRED` | 当前站点不支持这项 Flow Studio 操作 | 联系站点管理员；仅升级本机 hs 无法启用该功能 |
| `FLOW_REVIEW_REJECTED` | 机器审核没通过；`review_reason` 说原因 | 修复包后重新发布 |
| `FLOW_REVIEW_DECLINED` | 人工审核没通过；`review_reason` 是审核理由 | 按理由修改后重新发布 |
| `FLOW_REVIEW_REVOKED` | 管理员撤销了该版本的通过；`review_reason` 说原因 | 按理由修改后重新发布 |
| `FLOW_REVIEW_FAILED` | 花生的审核服务出错，不是包的问题（不显示原因原文） | 重新发布 |
| `FLOW_REVIEW_IN_PROGRESS` | 只有旧版花生服务器会报：同一时间只审一个版本，未重新上传 | 按 `next_command` 跟进该次审核；审核结束后再提交新版本 |
| `FLOW_TAKEN_DOWN` | `hs flow release <id>` 时工作流已被花生下架；`taken_down_reason` 说原因 | 联系花生恢复；重新发布没有用 |
| `FLOW_NOTHING_TO_RELEASE` | `hs flow release <id>` 没有待公开的新版本：新版本还在检查中或审核中、审核失败，或没有新版本（公开版已经是最新的）；`latest_status` 说明是哪一种 | 等审核通过，或修改后重新发布；`hs flow show <id>` 看状态 |
| `FLOW_RELEASE_STALE` | 新版本已经不能公开了（期间又提交了新版本，或状态变了）| `hs flow show <id>` 看当前状态 |

## 发布

| 码 | 含义 | 怎么办 |
|---|---|---|
| `CAPTCHA_REQUIRED` | Bilibili 需要安全检查 | 在浏览器中完成检查 |
| `PUBLISH_FAILED` | Bilibili 拒绝提交 | 原因在 `message` 中传递 |
| `PUBLISH_NOT_READY` | 发布前先导出视频 | 先运行 `hs export` |
