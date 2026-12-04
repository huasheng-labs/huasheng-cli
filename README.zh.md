<div align="center">

# hs · 花生命令行

**一句话到成片，能发布**

[![Release](https://img.shields.io/github/v/release/huasheng-labs/huasheng-cli?style=flat-square&color=00a1d6)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey?style=flat-square)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)

[English](README.md) · **简体中文**

</div>

---

`hs` 把[花生](https://www.huasheng.cn)的视频创作能力搬到了命令行，也搬进了 AI 客户端。你说要一个什么视频，花生负责写稿、分镜、配音、找画面、渲染成片。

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
- 确认分镜表花积分，发布会公开。制作完成后换配音、往素材库加视频，这些也花积分，且扣了不退。`hs` 做命令说的事并报告花费；是否先问你，取决于你自己、你的脚本，或你的 AI 客户端。
- 文稿、配音录音、画面会上传到花生用于创作视频；没有单独的遥测通道或后台更新器。唯一的其他连接是每小时检查一次 GitHub 和 npm 上的最新版本号，只发送 hs 的版本，可以用 `HS_NO_UPDATE_CHECK=1` 关掉。

[登录、隐私与系统要求](docs/security.zh.md) · [积分](docs/videos/credits.zh.md)

## 反馈

发现 bug 或有功能建议？[开个 issue](https://github.com/huasheng-labs/huasheng-cli/issues)。
