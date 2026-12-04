# 做第一个工作流

[English](quickstart.md) · **简体中文**

工作流是一个程序：它有自己的 agent、工具和编辑器集成，跑在花生上。这页让一个起始模板在本地跑起来。后面的事——项目布局、SDK、发布——在页底的链接里。

## 需要什么

- hs，装好并登录（[安装](../install.zh.md)）
- 桌面版 Google Chrome。本地开发不支持其他浏览器。
- macOS 13 或更新版本，或 Windows x64 带 WSL 2。支持 Intel Mac，但完整的本地工作流开发尚未在 Intel 硬件上验证过。

## 启动它

在你想放源码的目录里，跑这些命令。macOS 终端和 Windows PowerShell 里都能用。

```bash
hs version
hs auth login
hs flow init science-video
cd science-video
hs flow dev
```

`init` 创建一个带配音的视频起始模板，装好依赖。`dev` 在前台运行，在 Chrome 里打开花生的开发页面，给一个新项目用。如果 Chrome 问，允许本地网络访问。hs 用你的默认 Chrome 配置打开，不会用测试工具起的那种带自己配置的 Chrome；要用另一个窗口或配置，传 `--no-open`，自己打开打印出的网址。

第一次跑时用这段话：

> Use this script exactly as written to make a landscape science short. Narrate it over footage, and
> let me confirm the storyboard first. The script: "When lightning strikes, light and sound set off
> together. Light travels faster, so we see the flash first and hear the thunder afterwards."

确认分镜表卡片，等配音和画面，播放结果。

## 刚才发生了什么

第一次启动会下载本地引擎，几百 MiB，之后复用。你的代码留在 `science-video`；hs 创建的其他东西都在 `~/.hs` 下。在 dev 里创建和对话会花你账号的积分。

`dev` 不监听文件。它跑一次 `flow.pack.json` 里的 `build`，冻结一份插件副本，跑那份副本。改了源码之后，用 Ctrl-C 停掉 dev，再重新启动。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 理解项目布局，每个文件是干什么的 | [项目结构](project.zh.md) |
| 在网页里显示进度、字幕和结果 | [项目快照](snapshot.zh.md) |
| 加 agent 能调的工具 | [工具](tools.zh.md) |
| 找出为什么某处失败了 | [调试](debugging.zh.md) |
| 发布工作流，让别人能用 | [发布](publishing.zh.md) |
| 查一个 SDK 类型或字段 | [SDK 参考](reference/sdk.zh.md) |
