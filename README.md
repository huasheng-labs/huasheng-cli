<div align="center">

<img src=".github/assets/banner.zh.png" alt="花生命令行" width="100%">

<p></p>

[![npm](https://img.shields.io/npm/v/@huasheng-labs/hs?style=flat-square&logo=npm&color=00a1d6)](https://www.npmjs.com/package/@huasheng-labs/hs)
[![Release](https://img.shields.io/github/v/release/huasheng-labs/huasheng-cli?style=flat-square&color=00a1d6)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey?style=flat-square)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[English](README.en.md) · **简体中文**

</div>

---

在 **DeepSeek Harness、Codex、Claude Code 或终端**里用[花生](https://www.huasheng.cn)：做一条视频，或者开发一个能反复做视频的工作流。

| 你想交付什么？ | 自己动手 | 交给 AI |
|---|---|---|
| 一条 MP4 | [逐步做视频](docs/videos/standard.md)：自己看分镜、选画面、确认制作、导出 | [委托助手做视频](docs/videos/quickstart.md)：给受众、文稿和授权范围，让它交回成片 |
| 一个可复用的工作流 | [从模板开始](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.md)：自己改导演指令、本地预览、检查打包结果 | [委托助手开发](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.md)：说清输入和预期输出，让它交回可验证的工程 |

两条路用同一套 hs。[安装并登录](docs/install.md)后，自己操作不需要连接 AI 客户端；想让助手执行，再[接入 DeepSeek Harness、Codex 或 Claude Code](docs/connect.md)。

## 安装

**交给 AI**：把这段发给你的 AI 助手（DeepSeek Harness、Codex、Claude Code、Cursor 等）：

```text
请帮我安装花生命令行 hs，并把它接入你自己。按当前系统执行：

macOS / Linux：curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
Windows PowerShell：irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
Windows CMD：powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"

装好后运行 hs docs read connect --lang zh，按里面的说明把 hs 接入你所在的客户端（DeepSeek Harness、Claude Code、Codex 等），需要重开会话就告诉我。然后运行 hs auth login，把登录地址给我，由我在浏览器里确认。最后用 hs account 查一次我的账号和积分余额，确认能用。这一步不要创建视频，也不要花积分。
```

登录要由你本人在浏览器的 B 站授权页确认，助手只负责把地址交给你。

**自己动手**：

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
hs auth login
```

**Windows**，在 PowerShell 里：

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
hs auth login
```

**Windows**，在 CMD 里（装好后新开一个 CMD 窗口再运行 `hs auth login`）：

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

用 npm 安装（`npm install -g @huasheng-labs/hs`）和其它方式见[完整安装指南](docs/install.md) · [接入 AI 客户端](docs/connect.md)。

## 做视频

**交给 AI**：把这段发给已接入 hs 的助手：

```text
用花生标准版给我做一条视频，文稿是：［你的文稿］。不确定步骤就先运行 hs docs read videos/standard --lang zh。先拟分镜方案，把方案和报价给我看，等我同意再开始制作；完成后导出 MP4，告诉我文件路径、项目号和实际花费。不要投稿。
```

**自己动手**：一条命令出成片：

```bash
hs make --script "Three little-known facts about Hangzhou's West Lake" --out ./out.mp4
```

标准版的一键制作会替你确认分镜方案并花费积分。如果想先看报价，选[逐步制作标准版视频](docs/videos/standard.md)：选中新建的项目，回答问题，等分镜方案就绪后再决定是否确认。项目到 `READY` 后就可以导出。

如果一个已发布的工作流正好做你要的那类视频，点名让它来：

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

[做视频快速开始](docs/videos/quickstart.md) · [hs 是什么？](docs/overview.md)

## 做工作流

工作流（Flow）是可复用的视频创作流程：它有自己的 agent、工具和编辑器集成，跑在花生上。当你反复做同一类视频，或者想让别人也能做的时候，就做一个。

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
在当前目录开发一个花生工作流。用户给［输入］，工作流交回［结果］，在［步骤］等用户确认。先运行 hs docs read flows --lang zh。用 hs flow init science-video 新建工程，同名目录已存在就停下。按需求改模板，按工程锁定的 SDK 查接口。用 hs flow dev 启动预览，把地址给我。不要加 --script、替我在页面里操作或花积分。我试完后，检查工程，停掉本次 dev，再用 hs flow pack 检查打包结果。交回工程路径、检查结果和未验证项。不要发布。
```

**自己动手**　在一个没有同名子目录的位置新建工程。开发页创建项目和对话会消耗积分。

```bash
hs flow init science-video
cd science-video
hs flow dev
```

[用 hs 开发工作流](docs/flows.md) · [工作流开发教程（huasheng-flows）](https://github.com/huasheng-labs/huasheng-flows)

## 文档

| 你想做的事 | 去哪读 |
|---|---|
| 装 hs 并登录 | [安装](docs/install.md) |
| 在 DeepSeek Harness、Claude、Codex、Cursor 或其他 AI 客户端里用 hs | [接入 AI 客户端](docs/connect.md) |
| 做第一个视频 | [做视频：快速开始](docs/videos/quickstart.md) |
| 开发和发布工作流 | [用 hs 开发工作流](docs/flows.md) |
| 学写工作流：教程、SDK 规范、示例和组件 | [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows) |
| 在标准版和工作流之间选 | [hs 是什么？](docs/overview.md) |
| 查一条命令 | [命令参考](docs/reference/cli.md) |
| 升级 hs、插件或工作流项目 | [升级](docs/upgrading.md) |

## 安全边界

- CLI 和所有 AI 客户端共享一个本地凭据；`hs` 永远不会收到你的 B 站密码。
- 标准版确认分镜方案会花积分。制作后换配音、把视频加入素材库，也可能产生费用。导出 MP4 不等于向 B 站投稿；如果只要本地文件，告诉助手「导出后停下，不要投稿」。
- 文稿、配音录音、画面会上传到花生用于创作视频；没有单独的遥测通道或后台更新器。唯一的其他连接是每小时检查一次 GitHub 和 npm 上的最新版本号，只发送 hs 的版本，可以用 `HS_NO_UPDATE_CHECK=1` 关掉。

[登录、隐私与系统要求](docs/security.md) · [积分](docs/videos/credits.md)

## 许可证

本仓库里的文档、安装脚本和 AI 客户端插件配置以 [MIT 许可证](LICENSE)开放。`hs` 程序免费下载使用，源码不在本仓库公开。开发工作流用的教程、示例和组件在 [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows)，同样以 MIT 开放。

## 反馈

发现 bug 或有功能建议？[开个 issue](https://github.com/huasheng-labs/huasheng-cli/issues)。
