# 用 hs 开发工作流

[English](flows.en.md) · **简体中文**

工作流（Flow）把一套视频创作方法变成可以反复使用的程序。hs 帮你创建工程、在本地试用、检查打包结果和提交审核。只想做一条成片，可以直接[使用已有工作流](videos/with-a-flow.md)。

- **第一次开发**　[从模板做一个科普工作流](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.md)，自己动手和委托编程助手都从这里开始。
- **已有工程**　直接打开源码目录，按 `flow.runtime.json` 的 `sdkVersion` 查本机依赖中的[SDK 规范和类型](flows/reference/sdk.md)。[开发指南](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.md)按效果介绍具体做法。
- **准备交付**　查看[提交审核与公开](flows/publishing.md)或[升级 SDK 和运行时](flows/upgrading.md)。

## 需要什么

先[安装并登录 hs](install.md)。本地开发使用桌面版 Google Chrome，支持 macOS 13 或更新版本，以及配有 WSL 2 的 Windows x64。Intel Mac 上的完整开发流程尚未经过实机验证。

首次启动会下载几百 MiB 的本地引擎，后续复用。源码留在你的工程目录，hs 自己的数据放在 `~/.hs` 下。**在开发页创建项目和对话会消耗积分。**

## 开发过程中的命令

| 步骤 | 命令 | 怎样确认结果 |
|---|---|---|
| 新建 | `hs flow init science-video` | 新目录中有带配音的模板，`flow.runtime.json` 已锁定版本。已有工程跳过这步。 |
| 试用 | 进入工程目录，运行 `hs flow dev` | 在 Chrome 打开这次会话的网址，检查导演是否按要求工作。修改源码后要重启 dev。 |
| 检查 | 在另一终端运行 dev 打印的 `hs flow shell <session-id>` | 在会话里运行工程检查。默认模板用 `bun run typecheck`。改文件时回到电脑上的源码目录。 |
| 打包 | 退出 shell，停掉本次 dev，在源码目录运行 `hs flow pack` | 核对清单、入口和警告。打包不会发布。 |
| 提交 | `hs flow publish` | [首次提交](flows/publishing.md#第一次发布)需要封面、名称和简介。记录工作流编号、版本和审核状态。 |
| 升级 | `hs flow upgrade --check` | 只检查。决定更新前先看[升级步骤](flows/upgrading.md)。 |

`hs flow dev` 每次运行使用启动时的工程副本。类型检查和打包都通过后，还需要在开发页换一个输入，验证关键的确认步骤和成片效果。

## 同时试用多个项目

从 hs 0.7.9 起，可在 macOS 上查看和调整 hs 管理的本地引擎。每个 `hs flow dev` 会话有独立的容器。同一台本地引擎上的会话共用 CPU 和内存。预览卡顿或收到内存不足提醒时，在另一终端运行 `hs flow resources`。这条命令无需登录，也不会启动引擎。

按会话 ID 查当前内存、峰值和 CPU 用量（100% 代表一核）。内存含缓存，可用量看所属引擎的 `available`。对比操作前后的 `OOM kills`，查看是否新增了因内存不足而被终止的进程。引擎的计数包含同机其他会话，`n/a` 表示该指标不可用。回到不再需要的 dev 终端按 Ctrl+C 释放会话，只关网页不会停止它。

会话异常退出后也可以运行 `hs flow resources`，查看最近七天记录到的内存不足事件，最多显示三条。引擎可能已丢失退出前的事件，所以没有记录时仍需结合日志判断。

macOS 上，hs 按电脑内存为主引擎选择默认规格。逻辑核数不足时，CPU 数最多取本机核数。

| 电脑内存 | 主引擎默认 CPU / 内存 |
|---|---|
| 低于 16 GiB | 2 核 / 4 GiB |
| 16 至不足 32 GiB | 4 核 / 6 GiB |
| 32 至不足 64 GiB | 6 核 / 12 GiB |
| 64 GiB 及以上 | 8 核 / 16 GiB |

手动设置优先于上表。比如运行 `hs flow configure --cpus 4 --memory-gib 8`，为主引擎指定 4 核和 8 GiB 内存。两个参数都填整数，CPU 不超过本机逻辑核数，内存至少 2 GiB，且给系统留出至少 2 GiB。运行 `hs flow configure --reset` 恢复自动选择。设置保存在本机，主引擎空闲停机后下次启动生效。现有会话继续运行。临时引擎最多使用 2 核、3 GiB。云端规格由平台管理。

## 交给编程助手

[接入助手](connect.md)后，在允许写入的目录里发送下面这段。向助手描述工作流应该如何处理不同输入。真正的试用题目留到花生开发页再发。

```text
请用花生开发工作流。用户给［输入］，工作流交回［结果］，在［步骤］等用户确认。先运行 hs docs read flows --lang zh。已有工程就在源码目录修改，否则用 hs flow init science-video 创建工程，同名目录已存在时不要覆盖。按 flow.runtime.json 锁定的 SDK 版本核对项目里的规范和类型。
添加工具前先看已有步骤和 hs docs read flows/runtime --lang zh。固定步骤写进代码，只为导演需要判断的任务补充说明。只有我要求某个角色自主探索时，才给它加查找指引。告诉我哪些内容会进入导演上下文，哪些操作会扣费。
用 hs flow dev 预览，交给我会话 ID 和网页地址。不要加 --script 或替我创建项目、发消息、花积分。在对应的 hs flow shell <session-id> 中运行工程检查。等我试完，停掉本次 dev 并运行 hs flow pack。告诉我改动、检查结果、警告和未验证的行为。不要升级或发布。
```

## 查命令和下一步

`hs version` 显示本机版本。`hs docs list --lang zh` 列出随这个版本安装的手册。读取手册无需登录。

| 要解决的问题 | 离线查阅 |
|---|---|
| 快速上手、理解工程 | `hs docs read flows/quickstart --lang zh` · `hs docs read flows/project --lang zh` |
| [查沙箱命令、SDK 与导演说明](flows/runtime.md) | `hs docs read flows/runtime --lang zh` |
| 调试或查错误码 | `hs docs read flows/debugging --lang zh` · `hs docs read reference/errors --lang zh` |
| 试用新版、跟进审核和公开 | `hs docs read flows/publishing --lang zh` |
| 核对 SDK 和运行时升级 | `hs docs read flows/upgrading --lang zh` |

[命令参考](reference/cli.md#工作流) · [资讯快报示例](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/news-brief) · [排行榜示例](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/tier-list) · [音色选择组件](https://github.com/huasheng-labs/huasheng-flows/tree/main/packages/voice-picker)
