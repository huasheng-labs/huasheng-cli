# 升级

[hs 总览](overview.md)　·　[English](upgrading.en.md)

**交给 AI**：把这段发给已接入 hs 的助手：

```text
查一下你现在用的花生命令行 hs 是不是最新版：
运行 hs upgrade --check，
告诉我当前版本和推荐版本，先不要安装。
等我同意再更新；
如果它给出要我自己运行的安装命令，把命令原样给我。
更新后告诉我怎么重连你的 MCP 连接或刷新插件，
重连后核对 hs_version。
如果我有工作流工程，再到工程目录运行 hs flow upgrade --check，
只报告结果，不要改项目。
```

助手可用 `hs_read`（`upgrade --check`）比较版本。你同意安装后，它才用 `hs_commit` 更新并跟进作业。如果 hs 返回手动安装命令，请自行运行。重连客户端，把 `hs_help` 返回的 `hs_version` 和终端的 `hs --version` 对照；不一致说明客户端还在用旧进程，或启动了另一份程序。

**自己动手**：三样东西分开升级：

| 什么 | 怎么升级 |
|---|---|
| **hs 本身** | 运行 `hs upgrade --check` 核对版本，再用 `hs upgrade` [更新 hs](install.md#更新) |
| **你的 AI 客户端的插件或 MCP 连接** | [重连 MCP 或刷新插件](connect.md#保持最新) |
| **工作流项目的 SDK 和运行时** | 在工程目录运行 `hs flow upgrade --check`，再决定是否[更新项目](flows/upgrading.md) |

升级 hs 永远不会改工作流项目。每个项目保持锁定的 SDK 和运行时版本，直到你升级它。
