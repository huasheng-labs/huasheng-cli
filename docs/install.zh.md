# 安装、登录、更新、卸载

[hs 总览](overview.md)　·　[English](install.en.md)

在运行助手的电脑上安装 hs，登录一次，再[连接 AI 客户端](connect.md)。之后可以直接在对话里请助手做视频，不必逐条输入命令。下面每一步都可以交给助手，也可以自己在终端里做。

## 安装

hs 支持 macOS、glibc Linux 和 Windows 的 x64 与 ARM64。0.7.11 新增 Linux ARM64 和 Windows ARM64 原生安装包。Linux 和 Windows ARM64 上可使用命令行、MCP 和云端 Flow，安装包不提供托管的本地 Flow 引擎。

**交给 AI**：把这段发给你的 AI 助手（DeepSeek Harness、Codex、Claude Code、Cursor 等）：

```text
请帮我安装花生命令行 hs，并把它接入你自己。按当前系统执行：

macOS / Linux：curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
Windows PowerShell：irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
Windows CMD：powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"

装好后运行 hs docs read connect --lang zh，
按里面的说明把 hs 接入你所在的客户端
（DeepSeek Harness、Claude Code、Codex 等），
需要重开会话就告诉我。
然后运行 hs auth login，把登录地址给我，由我在浏览器里确认。
最后用 hs account 查一次我的账号和积分余额，确认能用。
这一步不要创建视频，也不要花积分。
```

助手装好后会告诉你是否要重开会话，并把登录地址交给你。登录只能由你本人在浏览器里确认。

**自己动手**：三种方式任选，得到的是同一个程序。

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows**，在 PowerShell 里：

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

**Windows**，在 CMD 里：

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

安装脚本会下载对应平台的包，**校验 SHA256**，装到 `~/.hs/bin`。macOS 和 Linux 上，`~/.local/bin/hs` 会变成指向它的链接（如果那里已有文件，先移到 `~/.hs/backups`）；不会改 shell 配置。Windows 上，`~/.hs\bin` 会加进用户 PATH 和当前 PowerShell 会话；从 CMD 安装时，新开一个 CMD 窗口才能直接运行 `hs`。不需要管理员权限。

**用 npm**，如果你本来就在 Node 生态里，或者只是想先试试：

```bash
npx @huasheng-labs/hs --help
npm install -g @huasheng-labs/hs    # 命令还是 `hs`
```

npm 包是个小启动器；npm 会将对应平台的预编译程序作为可选依赖下载。安装脚本不需要再下载一份程序，也不会在本机编译。

<details>
<summary>不用安装脚本，手动下载</summary>

从[发布页](https://github.com/huasheng-labs/huasheng-cli/releases/latest)下载对应平台的包，用同一发布里的 `SHA256SUMS` 校验，解压到 PATH 上的某个位置。

</details>

## 登录

**交给 AI**：把这段发给已接入 hs 的助手：

```text
请帮我登录花生命令行 hs：
用 hs_login 工具，或者运行 hs auth login，
把登录地址给我，由我在浏览器里确认。
不要让我把密码、cookie 或回调地址发给你。
确认后运行 hs account，告诉我账号和积分余额。
如果这台电脑没有浏览器（远程服务器、容器），
告诉我在它的终端里自己运行 hs auth login --no-browser。
```

**自己动手**：

```bash
hs auth login
```

这会打开浏览器。在 B 站授权页确认登录，然后回到终端。hs 把会话存在 `~/.hs/credentials.json`（权限 600）。

这台电脑没有浏览器时（SSH、云服务器、容器），运行 `hs auth login --no-browser`：在任意有浏览器的设备上打开它打印的地址并确认，再把浏览器跳到的 `127.0.0.1…/callback?code=…` 地址粘回等待登录的终端。详见[登录与本地文件](security.md#登录与本地文件)。

确认已登录：

```bash
hs account
```

这会打印你的账号、积分余额和权限。如果提示未登录，再跑一次 `hs auth login`。核对账号后，到助手对话中[做一次只读连接检查](connect.md#检查连接)。

## 更新

**交给 AI**：把这段发给已接入 hs 的助手：

```text
请检查我的花生命令行 hs 是不是最新版：
运行 hs upgrade --check，
告诉我当前版本和最新版本，先不要安装。
等我同意再运行 hs upgrade；
如果它打印的是要我自己运行的安装命令，把命令原样给我。
更新后告诉我怎么重连你的 hs MCP 连接，重连后核对版本号。
```

**自己动手**：

```bash
hs upgrade --check   # 只查看已安装版本和最新发布版本，不安装
hs upgrade           # 准备好后再更新
```

macOS / Linux 独立安装的 hs 会校验新程序后再替换；全局包管理器安装的 hs 通过原包管理器更新。如果 hs 打印了安装命令（例如通过 npx 或 Windows 安装脚本使用时），请按提示运行。

更新后，重启正在运行的 `hs flow dev` 会话，并在 [AI 客户端中重连 MCP](connect.md#保持最新)。更新 hs 不会改变[工作流项目的 SDK 或运行时](flows/upgrading.md)。

## 卸载

**交给 AI**：把这段发给你的助手：

```text
请帮我卸载花生命令行 hs，但不要删除我的项目，
也不要动 ~/.hs 里的数据。
先运行 hs docs read install --lang zh 看「卸载」一节，
判断 hs 是怎么装的（npm 还是安装脚本），
把你要删除的文件路径和要改的 PATH 条目列给我，等我同意再删。
再告诉我怎么把 hs 从你所在的客户端断开。
```

**自己动手**：先停止正在运行的 hs 会话，并断开 AI 客户端连接。**卸载命令不需要删除项目，也不需要退出账号。**

- **npm 安装**：运行 `npm uninstall -g @huasheng-labs/hs`；如果用的是其他包管理器，用原来的包管理器卸载。
- **macOS / Linux 安装脚本**：用 `command -v hs` 找到命令，用 `ls -l` 检查它。默认安装时，先确认 `~/.local/bin/hs` 是指向 `~/.hs/bin/hs` 的链接，再移除这个链接和对应的可执行文件。如果设置过 `HS_INSTALL_DIR`，只移除该目录里核对过的可执行文件。
- **Windows 安装脚本**：用 `(Get-Command hs).Source` 找到可执行文件，删除该文件。如果安装脚本添加了**用户** Path，只移除对应的那一项，再重新打开终端。

**可选的数据清理**：先检查 `HS_HOME`（默认 `~/.hs`）里的内容。它可能包含登录凭据、本地工作流项目数据、备份和运行时缓存。请先备份要保留的项目。仅卸载命令不会删除这些文件、云端项目或已经导出的视频。
