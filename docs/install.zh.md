# 安装、登录、更新、卸载

[English](install.md) · **简体中文**

在运行助手的电脑上安装 hs，登录一次，再[连接 AI 客户端](connect.zh.md)。之后可以直接在对话里请助手做视频，不必逐条输入命令。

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

安装脚本会下载对应平台的包，**校验 SHA256**，装到 `~/.hs/bin`。macOS 和 Linux 上，`~/.local/bin/hs` 会变成指向它的链接（如果那里已有文件，先移到 `~/.hs/backups`）；不会改 shell 配置。Windows 上，`~/.hs\bin` 会加进用户 PATH 和当前会话。不需要管理员权限。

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

这会打开浏览器。在 B 站授权页确认登录，然后回到终端。hs 把会话存在 `~/.hs/credentials.json`（权限 600）。

确认已登录：

```bash
hs account
```

这会打印你的账号、积分余额和权限。如果提示未登录，再跑一次 `hs auth login`。核对账号后，到助手对话中[做一次只读连接检查](connect.zh.md#检查连接)。

## 更新

```bash
hs upgrade --check   # 只查看已安装版本和最新发布版本，不安装
hs upgrade           # 准备好后再更新
```

macOS / Linux 独立安装的 hs 会校验新程序后再替换；全局包管理器安装的 hs 通过原包管理器更新。如果 hs 打印了安装命令（例如通过 npx 或 Windows 安装脚本使用时），请按提示运行。

更新后，重启正在运行的 `hs flow dev` 会话，并在 [AI 客户端中重连 MCP](connect.zh.md#保持最新)。更新 hs 不会改变[工作流项目的 SDK 或运行时](flows/upgrading.zh.md)。

## 卸载

先停止正在运行的 hs 会话，并断开 AI 客户端连接。**卸载命令不需要删除项目，也不需要退出账号。**

- **npm 安装：**运行 `npm uninstall -g @huasheng-labs/hs`；如果用的是其他包管理器，用原来的包管理器卸载。
- **macOS / Linux 安装脚本：**用 `command -v hs` 找到命令，用 `ls -l` 检查它。默认安装时，先确认 `~/.local/bin/hs` 是指向 `~/.hs/bin/hs` 的链接，再移除这个链接和对应的可执行文件。如果设置过 `HS_INSTALL_DIR`，只移除该目录里核对过的可执行文件。
- **Windows 安装脚本：**用 `(Get-Command hs).Source` 找到可执行文件，删除该文件。如果安装脚本添加了**用户** Path，只移除对应的那一项，再重新打开终端。

**可选的数据清理：**先检查 `HS_HOME`（默认 `~/.hs`）里的内容。它可能包含登录凭据、本地工作流项目数据、备份和运行时缓存。请先备份要保留的项目。仅卸载命令不会删除这些文件、云端项目或已经导出的视频。
