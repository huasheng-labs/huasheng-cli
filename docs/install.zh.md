# 安装、登录、更新、卸载

[English](install.md) · **简体中文**

不管之后用哪个客户端，这一步只做一次。

## 安装

三种方式任选，得到的是同一个程序。

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows**，在 PowerShell 里：

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

安装脚本会下载对应平台的包，**校验 SHA256**，装到 `~/.hs/bin`，hs 的所有文件都在这个目录下。macOS 和 Linux 上，`~/.local/bin/hs` 会变成指向它的链接（如果那里已有文件，先移到 `~/.hs/backups`）；不会改 shell 配置。Windows 上，`~/.hs\bin` 会加进用户 PATH 和当前会话。不需要管理员权限。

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

```bash
hs auth login
```

这会打开浏览器。在花生网站上登录，然后回到终端。hs 把会话存在 `~/.hs/credentials.json`（权限 600）。

确认已登录：

```bash
hs account
```

这会打印你的账号、积分余额和权限。如果提示未登录，再跑一次 `hs auth login`。

## 更新

```bash
hs upgrade
```

`hs upgrade` 做什么取决于你怎么装的 hs：

| 安装方式 | `hs upgrade` 做什么 |
| :--- | :--- |
| `install.sh` 或下载的包（macOS、Linux） | 下载最新发布和它的 `SHA256SUMS`，校验，确认新文件能启动，然后替换 |
| `npm`、`pnpm` 或 `bun` 全局安装 | 跑 `npm i -g @huasheng-labs/hs@latest`（或 pnpm / bun 的等价命令） |
| `npx`，或项目的 `node_modules` | 打印你要在那里跑的命令 |
| `install.ps1`（Windows） | 打印 PowerShell 安装命令让你自己跑 |

任何一步失败，`hs upgrade` 报 `UPGRADE_FAILED`，当前的 hs 不变。如果 hs 在一个你没有写权限的目录里，用安装脚本重新装到用户可写的位置，不需要给整个 CLI 提权。

升级之后：用 Ctrl-C 停掉正在跑的 `hs flow dev`，用新的 hs 重新启动，并在 AI 客户端里重连 hs 的 MCP 服务（[怎么做](connect.zh.md)）。

升级 hs 永远不改你的工作流项目。要把项目迁到更新的 SDK 和运行时，见[升级工作流项目](flows/upgrading.zh.md)。

### 从 0.6.x 升级

0.6.2 检查的是旧发布仓库。要切换到新的发布渠道，请用本页的安装方式重新安装，不要依赖旧程序的更新检查。macOS / Linux 用 `command -v hs`，Windows 用 `(Get-Command hs).Source` 核对终端实际运行的程序。如果 AI 客户端使用了完整路径，也要更新配置并重新连接。

### 什么时候 hs 会提示你升级

跑完一条命令后 hs 会提到更新版本：`Update recommended: hs X is available ...`。读 stderr 的脚本和 agent 看到同一行，最多每 4 小时一次；`--json` 输出里有 `update: {latest, command}` 字段；通过 MCP 连接的 AI 客户端会在工具结果上收到一句提示，让助手告诉你并问你要不要升级。设 `HS_NO_UPDATE_CHECK=1` 可以关掉这个检查。

## 卸载

先停止正在运行的 hs 会话，并断开 AI 客户端连接。**卸载命令不需要删除项目，也不需要退出账号。**

- **npm 安装：**运行 `npm uninstall -g @huasheng-labs/hs`；如果用的是其他包管理器，用原来的包管理器卸载。
- **macOS / Linux 安装脚本：**用 `command -v hs` 找到命令，用 `ls -l` 检查它。默认安装时，先确认 `~/.local/bin/hs` 是指向 `~/.hs/bin/hs` 的链接，再移除这个链接和对应的可执行文件。如果设置过 `HS_INSTALL_DIR`，只移除该目录里核对过的可执行文件。
- **Windows 安装脚本：**用 `(Get-Command hs).Source` 找到可执行文件，删除该文件。如果安装脚本添加了**用户** Path，只移除对应的那一项，再重新打开终端。

**可选的数据清理：**先检查 `HS_HOME`（默认 `~/.hs`）里的内容。它可能包含登录凭据、本地工作流项目数据、备份和运行时缓存。请先备份要保留的项目。仅卸载命令不会删除这些文件、云端项目或已经导出的视频。
