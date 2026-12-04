<div align="center">

# hs · 花生命令行

**一句话到成片，能发布**

[![Release](https://img.shields.io/github/v/release/huasheng-labs/huasheng-cli?style=flat-square&color=00a1d6)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey?style=flat-square)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)

[English](README.md) · **简体中文**

</div>

---

在 **Codex、Claude Code 或终端**里用[花生](https://www.huasheng.cn)：做一条视频，或者开发一个能反复做视频的工作流。

| 你想交付什么？ | 自己动手 | 交给 AI |
|---|---|---|
| 一条 MP4 | [逐步做视频](docs/videos/standard.zh.md)：自己看分镜、选画面、确认制作、导出 | [委托助手做视频](docs/videos/quickstart.zh.md)：给受众、文稿和授权范围，让它交回成片 |
| 一个可复用的工作流 | [从模板开始](docs/flows/quickstart.zh.md)：自己改导演指令、本地预览、检查打包结果 | [委托助手开发](docs/flows/quickstart.zh.md#把开发需求交给编程助手)：说清输入和预期输出，让它交回可验证的工程 |

两条路用同一套 hs。[安装并登录](docs/install.zh.md)后，自己操作不需要连接 AI 客户端；想让助手执行，再[接入 Codex 或 Claude Code](docs/connect.zh.md)。

## 安装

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

**用 npm：**

```bash
npm install -g @huasheng-labs/hs
hs auth login
```

[完整安装指南](docs/install.zh.md) · [接入 AI 客户端](docs/connect.zh.md)

## 做视频

一条命令出成片：

```bash
hs make --script "Three little-known facts about Hangzhou's West Lake" --out ./out.mp4
```

标准版的一键制作会替你确认分镜方案并花费积分。如果想先看报价，选[逐步制作标准版视频](docs/videos/standard.zh.md)：选中新建的项目，回答问题，等分镜方案就绪后再决定是否确认。项目到 `READY` 后就可以导出。

如果一个已发布的工作流正好做你要的那类视频，点名让它来：

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

[做视频快速开始](docs/videos/quickstart.zh.md) · [hs 是什么？](docs/overview.zh.md)

## 做工作流

工作流（Flow）是可复用的视频创作流程：它有自己的 agent、工具和编辑器集成，跑在花生上。当你反复做同一类视频，或者想让别人也能做的时候，就做一个。

```bash
hs flow init my-flow
cd my-flow
hs flow dev
```

[工作流快速开始](docs/flows/quickstart.zh.md)

## 文档

| 你想做的事 | 去哪读 |
|---|---|
| 装 hs 并登录 | [安装](docs/install.zh.md) |
| 在 Claude、Codex、Cursor 或其他 AI 客户端里用 hs | [接入 AI 客户端](docs/connect.zh.md) |
| 做第一个视频 | [做视频：快速开始](docs/videos/quickstart.zh.md) |
| 开发和发布工作流 | [工作流：快速开始](docs/flows/quickstart.zh.md) |
| 在标准版和工作流之间选 | [hs 是什么？](docs/overview.zh.md) |
| 查一条命令 | [命令参考](docs/reference/cli.zh.md) |
| 升级 hs、插件或工作流项目 | [升级](docs/upgrading.zh.md) |

## 安全边界

- CLI 和所有 AI 客户端共享一个本地凭据；`hs` 永远不会收到你的 B 站密码。
- 标准版确认分镜方案会花积分。制作后换配音、把视频加入素材库，也可能产生费用。导出 MP4 不等于向 B 站投稿；如果只要本地文件，告诉助手「导出后停下，不要投稿」。
- 文稿、配音录音、画面会上传到花生用于创作视频；没有单独的遥测通道或后台更新器。唯一的其他连接是每小时检查一次 GitHub 和 npm 上的最新版本号，只发送 hs 的版本，可以用 `HS_NO_UPDATE_CHECK=1` 关掉。

[登录、隐私与系统要求](docs/security.zh.md) · [积分](docs/videos/credits.zh.md)

## 反馈

发现 bug 或有功能建议？[开个 issue](https://github.com/huasheng-labs/huasheng-cli/issues)。
