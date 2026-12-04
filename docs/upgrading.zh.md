# 升级

[English](upgrading.md) · **简体中文**

> “查一下助手现在用的是不是最新版 hs。告诉我当前版本和推荐版本，先不要安装。”

助手可用 `hs_read`（`upgrade --check`）比较版本。你同意安装后，它才用 `hs_commit` 更新并跟进作业。如果 hs 返回手动安装命令，请自行运行。重连客户端，把 `hs_help` 返回的 `hs_version` 和终端的 `hs --version` 对照；不一致说明客户端还在用旧进程，或启动了另一份程序。

三样东西分开升级：

| 什么 | 怎么升级 |
|---|---|
| **hs 本身** | 运行 `hs upgrade --check` 核对版本，再用 `hs upgrade` [更新 hs](install.zh.md#更新) |
| **你的 AI 客户端的插件或 MCP 连接** | [重连 MCP 或刷新插件](connect.zh.md#保持最新) |
| **工作流项目的 SDK 和运行时** | 在工程目录运行 `hs flow upgrade --check`，再决定是否[更新项目](flows/upgrading.zh.md) |

升级 hs 永远不会改工作流项目。每个项目保持锁定的 SDK 和运行时版本，直到你升级它。
