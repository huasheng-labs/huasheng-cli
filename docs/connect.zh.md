# 连接 AI 客户端

[English](connect.en.md) · **简体中文**

先安装 hs 并运行 `hs auth login`（见[安装](install.md)）。客户端会在需要花生功能时自行启动
`hs mcp serve`，你不需要一直保持这个命令运行。客户端与命令行使用同一用户及同一 hs 凭据目录时共用登录态。

按下面的说明为客户端选择一种接入方式，开一个新对话，先[检查连接](#检查连接)，再开始做视频。

## 让助手自己接入

**交给 AI**：hs 装好后，把这段发给要接入的助手：

```text
请把花生命令行 hs 接入你自己。先判断你所在的客户端：DeepSeek Harness 安装花生插件 github:huasheng-labs/dsh-huasheng；Claude Code 和 Codex 装插件；其他客户端只配置 MCP 服务（命令 hs，参数 mcp serve）。插件和 MCP 服务不要同时装，具体步骤见 hs docs read connect --lang zh。如果找不到 hs，用它的完整路径（macOS / Linux 是 ~/.hs/bin/hs，Windows 是 %USERPROFILE%\.hs\bin\hs.exe）。配好后告诉我改了哪些配置、是否需要重开会话；重开后做一次只读的连接检查，不要创建或修改任何东西。
```

还没装 hs，就用[安装](install.md#安装)里的提示词，它会一并完成接入和登录。

**自己动手**：按下面的表选插件还是仅 MCP 服务，再照你所用客户端的那一节操作。

## 插件还是仅 MCP 服务

| | 插件 | 仅 MCP 服务 |
| :--- | :--- | :--- |
| **你得到什么** | hs 的 MCP 服务，外加一套告诉助手如何做视频、如何使用已发布的工作流（Flow）、如何开发工作流、如何升级的行为指引 | hs 的 MCP 服务。同样的指引可通过 `hs_help` 工具获取 |
| **适用客户端** | DeepSeek Harness、Claude Code、Codex | 任何能运行本地 stdio MCP 服务的客户端 |
| **适合** | 开发工作流，以及受益于分步指引的助手 | 制作和编辑视频，以及不支持插件的客户端 |

每个客户端二选一。两边同时装会让助手拿到两套完全相同的花生工具。

插件从你的 `PATH` 启动 `hs`。如果客户端找不到它，重启客户端（安装 hs 之前打开的应用看不到新的
`PATH`），或者只装 MCP 服务并写展开用户目录后的绝对路径：macOS 和 Linux 上是 `~/.hs/bin/hs`，Windows 上是
`%USERPROFILE%\.hs\bin\hs.exe`。

## DeepSeek Harness

DeepSeek Harness（DSH）用花生的 DSH 插件 [dsh-huasheng](https://github.com/huasheng-labs/dsh-huasheng) 接入。插件会一并装好 hs，并在 DSH 右侧提供花生面板，规划书、报价、制作进度和成片预览都在里面看。

在 DSH 左侧栏打开「插件」→「添加插件」，填 `github:huasheng-labs/dsh-huasheng` 安装，然后重启 DSH。装好后跟助手说「登录花生」，或在终端运行 `hs auth login`。使用说明、花钱规则和排障见 [dsh-huasheng](https://github.com/huasheng-labs/dsh-huasheng)。

## Claude Code

### 插件

```bash
claude plugin marketplace add huasheng-labs/huasheng-cli
claude plugin install huasheng@huasheng
claude plugin list
```

开一个新会话，直接描述你的需求。参见
[Claude Code 插件文档](https://code.claude.com/docs/en/plugin-marketplaces)。

### 仅 MCP 服务

```bash
claude mcp add --scope user huasheng -- hs mcp serve
claude mcp list
```

开一个新会话，输入 `/mcp` 查看连接状态。

## Codex

### 插件

```bash
codex plugin marketplace add huasheng-labs/huasheng-cli
codex plugin add huasheng@huasheng
codex plugin list
```

开一个新会话，直接描述你的需求。如果你的 Codex 没有 `codex plugin` 命令，就只用 MCP 服务。

### 仅 MCP 服务

```bash
codex mcp add huasheng -- hs mcp serve
codex mcp list
```

用 `codex mcp list` 检查配置，再在新会话中调用工具确认连接。

## Cursor

在 `~/.cursor/mcp.json`（所有项目）或某个项目的 `.cursor/mcp.json` 里的 `mcpServers` 下加入
`huasheng`：

```json
{
  "mcpServers": {
    "huasheng": {
      "command": "hs",
      "args": ["mcp", "serve"]
    }
  }
}
```

打开 Cursor 的 MCP 设置，启用 `huasheng`，确认工具已列出。参见
[Cursor MCP 文档](https://cursor.com/docs/context/mcp)。

## VS Code 与 GitHub Copilot

```bash
code --add-mcp '{"name":"huasheng","type":"stdio","command":"hs","args":["mcp","serve"]}'
```

或者从命令面板运行 **MCP: Open User Configuration**，在 `servers` 下添加该服务：

```json
{
  "servers": {
    "huasheng": {
      "type": "stdio",
      "command": "hs",
      "args": ["mcp", "serve"]
    }
  }
}
```

接受信任提示，然后在代理会话里确认花生工具已可用。参见
[VS Code MCP 配置参考](https://code.visualstudio.com/docs/agents/reference/mcp-configuration)。

## Claude Desktop 与其他 stdio 客户端

**Claude Desktop：** 下载
[huasheng.mcpb](https://github.com/huasheng-labs/huasheng-cli/releases/latest/download/huasheng.mcpb)，
打开并选择安装。Claude Desktop 不读取你的 shell `PATH`，所以扩展会要求你填写 `hs` 的完整路径：
`~/.hs/bin/hs`，Windows 上是 `%USERPROFILE%\.hs\bin\hs.exe`。

**其他客户端：** 任何能启动本地 stdio 服务的客户端都能接入 hs。命令设为 `hs`（或其完整路径），
参数设为 `mcp` 和 `serve`。接受 `mcpServers` JSON 块的客户端可以直接照抄上面 Cursor 的片段。

`hs mcp serve` 是本地进程，不是 HTTP 地址。只接受远程 HTTP MCP 服务的在线产品无法连接它。

## 检查连接

1. 检查客户端是否配置了 `huasheng`：DSH 的「插件」列表、`claude mcp list`、`codex mcp list`、Claude Code 里的
   `/mcp`，或客户端自己的 MCP 设置。
2. **交给 AI**：开一个新对话，把这段发给助手，让它做一次需要登录的查询：

   ```text
   用花生查一下我的积分余额，再列出我最近三个视频的标题和项目号。没有视频就告诉我，不要创建或修改任何东西。
   ```

   助手用 `hs_read` 查询 `account` 和 `project ls --limit 3`。新账号能看到余额、视频列表为空，就说明连接正常。仅看到工具列表或从 `hs_help` 查到版本，只能确认本地连接。
3. 如果某个工具报告 `NO_CREDENTIAL`，让助手帮你登录——它会调用 `hs_login` 并给你一个在浏览器中
   确认的链接——或者在终端运行 `hs auth login` 后再问一次。

**自己动手**：在终端运行 `hs account` 和 `hs project ls --limit 3`，看到的余额和视频应与助手给的一致。

## 选择下一步

连接正常后，把下面任意一段发给助手。想自己在终端操作，就读每段后面链接的那一页。

### 制作标准版视频

```text
用我的文稿拟一份花生标准版分镜方案，文稿是：［你的文稿］。不确定步骤就先运行 hs docs read videos/standard --lang zh。先让我看方案和报价，等我同意再开始制作。把项目号告诉我。
```

自己动手见[一步步做标准版视频](videos/standard.md)。

### 用已发布的工作流做视频

```text
帮我找适合做［视频类型，例如旅行解说］的已发布工作流，列出名称、ID 和它需要的输入。先让我选，不要创建项目，也不要上传文件。
```

自己动手见[用工作流做视频](videos/with-a-flow.md)。

### 导出成片

```text
用项目号［项目号］。先确认视频已就绪，再导出 MP4 给我试看，告诉我文件路径。不要投稿。
```

自己动手见[导出与发布](videos/export-and-publish.md)。

记下助手返回的项目号（`pid`）和任务句柄。对话中断后，把它们交给新对话，先查哪些任务还在运行，不要重新开始。如果你想自己开发工作流，而不是用现成的，见[用 hs 开发工作流](flows.md)。

## 助手能做什么

普通 stdio 客户端提供下列六个工具。`hs_help` 可查命令、参数和当前会话支持的入口。

| 工具 | 用法 |
|---|---|
| `hs_read` | 读取状态或报价，例如 `plan confirm --estimate`。只在命令支持时使用 `--estimate`。 |
| `hs_write` | 普通修改或本机工作，例如创建视频、导出、修改分镜；不保证能撤销。 |
| `hs_commit` | 花费积分、提交公开内容、永久删除或替换 hs 的操作。先征得用户同意；客户端是否弹窗由其权限设置决定。 |
| `hs_help` | 查询用法、风险分类、指南和 `hs_version`。 |
| `hs_job` | 查询、等待或停止本连接启动的本地作业。停止不撤销已发送的修改。 |
| `hs_login` | 若返回 `pending: true`，让用户打开 `authorize_url` 确认，再在同一连接调用 `hs_login` 查询结果。 |

命令入口不运行 `use`、`mcp serve` 或 `auth login`。`HS_MCP_TOOLSET=video` 还会排除工作流开发命令。把规范命令名放在 `command` 中；`argv` 是参数字符串数组，不是 shell 命令。针对项目的调用须显式指定项目号，只给一次，可用 `pid`。操作项目目录时传绝对路径 `cwd`。`hs_write` 和 `hs_commit` 必须传 `request_id`：同一连接重试同一动作时保留原值和参数；返回 `job_id` 后用 `hs_job` 跟进。`flow shell` 需要会话 ID 与有限的 `script`，不提供交互终端。若作业已结束但返回远程 `task`，用 `hs_read` 调用 `task wait`，不要重新提交。

风险取决于实际参数：`plan confirm --estimate` 是读取，批准分镜是提交；`chat send` 附加本地文件或 URL 也会走 `hs_commit`。不要把整组工具自动放行。

支持 MCP Apps 的客户端还可以向模型提供 `hs_open_workbench`、`hs_preview_timeline` 和 `hs_choose_footage`。卡片内部控件仅供应用使用，不是模型可以调用的工具。

## 只自动放行读取

让 `hs_read` 免询问运行，可以少点一次确认，也不会授权助手修改项目。但读取仍可能显示私人的账号或项目数据。`hs_write` 和 `hs_commit` 保持询问。

**交给 AI**：把这段发给已接入 hs 的助手：

```text
请把花生的只读工具 hs_read 设成免确认，hs_write 和 hs_commit 保持每次询问。先查清你这个客户端里这个工具的准确名字（Claude Code 里用 /permissions 看），把要改的配置文件和改动给我看，等我同意再改。
```

**自己动手**：

- **Claude Code：** 把该工具加进 `~/.claude/settings.json` 的 `permissions.allow`。以 `huasheng`
  名义添加的 MCP 服务对应的名字是 `mcp__huasheng__hs_read`；`/permissions` 会显示准确名字，插件
  提供服务时名字会有所不同。

  ```json
  { "permissions": { "allow": ["mcp__huasheng__hs_read"] } }
  ```

- **其他客户端：** 如果支持按工具授权，只放行 `hs_read`；否则保留询问。

## 保持最新

**交给 AI**：升级 hs 之后，把这段发给助手：

```text
我刚升级了花生命令行 hs。请告诉我怎么在你这个客户端重连 huasheng MCP 服务；如果你是通过插件接入的，按 hs docs read connect --lang zh 里「保持最新」一节刷新插件，告诉我是否需要开新会话。重连后用 hs_help 核对 hs_version，和终端里 hs version 的输出对一下。
```

**自己动手**：升级 hs 之后重连 MCP 服务；在那之前客户端会一直运行旧版本：

| 客户端 | 如何重连 |
| :--- | :--- |
| Claude Code | 输入 `/mcp`，选择 huasheng → Reconnect，或开一个新会话 |
| Codex | 重启客户端 |
| Cursor、VS Code | 在 MCP 设置里把 `huasheng` 关了再开，或重启客户端 |
| Claude Desktop | 退出并重新打开应用 |

然后让助手调用 `hs_help`，确认 `hs_version` 是新版本。

升级 hs 不会更新已安装的插件；请一并刷新并开新会话：

```bash
# Claude Code
claude plugin marketplace update huasheng
claude plugin update huasheng@huasheng

# Codex
codex plugin marketplace upgrade huasheng
codex plugin remove huasheng@huasheng
codex plugin add huasheng@huasheng
```

`hs upgrade` 见[安装](install.md)，凭据存储与网络边界见[安全](security.md)。
