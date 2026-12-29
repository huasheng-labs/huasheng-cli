# 把网页录成视频

[English](html-to-video.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe html-to-video`

将自动播放的 HTML 动画录成带透明通道的分镜素材。

## 何时使用

需要将已制作的网页动画录成分镜时使用。只调试页面、截图或修改项目标题时跳过。

- **执行位置** 花生平台
- **导演入口** 优先用工作流步骤 `record_html_clips`，同一操作只执行一次。缺少该步骤时使用沙箱命令 `html-to-video`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples html-to-video --scope script` 查看脚本。只选一个入口。
- **检查命令** `html-to-video --help`
- **TypeScript SDK（工作流插件和导演的 Bun 脚本）** `huasheng-flow-sdk/runtime` · `htmlToVideo`
- **输入** 网页地址、含 index.html 的目录或 HTML 文件。时长用毫秒，命令传 --duration-ms，SDK 传 durationMs。
- **输出** 命令输出一行 JSON，先检查 ok。成功时保存 video_url，核对时长和空白帧。可用 --out 或 SDK 的 out 保存视频。若命令返回 code 为 -606，或 SDK 抛出的 HtmlToVideoError.platformCode 为 -606，表示余额不足，停止提交新录制。retryable 仅供判断，SDK 不自动重试。
- **费用** 平台按录制秒数计费。查看帮助不会发起录制。

本地开发录制本地页面时会上传整个站点目录。传单个 HTML 文件也会上传其父目录。用独立目录只放必要素材，排除密钥和无关文件。

## 示例

只查看参数

```sh
html-to-video --help
```

确认预算和上传目录后录制六秒竖屏动画

```sh
html-to-video ./cards/title --width 1080 --height 1920 --duration-ms 6000 --out clips/title.webm
```

导演沙箱脚本 · 录制 ./site/index.html。把脚本放在与 site 目录同级的 record.ts，核对预算后运行 bun --no-install ./record.ts

```ts
import { htmlToVideo } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const result = await htmlToVideo({ target: './site', durationMs: 8000 })
  console.log(result.video_url)
}
```

仅用于工作流插件代码 · 核实工程 SDK 支持该入口后，在处理函数中传入取消信号

```ts
import { htmlToVideo } from 'huasheng-flow-sdk/runtime'

export async function recordClip(target: string, durationMs: number, signal: AbortSignal) {
  const result = await htmlToVideo({ target, durationMs }, { signal })
  return result.video_url
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-html-to-video/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-html-to-video
description: "需要将已制作的网页动画录成分镜时使用。只调试页面、截图或修改项目标题时跳过。"
---

优先用工作流步骤 `record_html_clips`，同一操作只执行一次。缺少该步骤时使用沙箱命令 `html-to-video`。需要编程时可在沙箱中改用 `huasheng-flow-sdk/runtime`，用 `capabilities examples html-to-video --scope script` 查看脚本。只选一个入口。
用 `capabilities describe html-to-video --lang zh` 核对用法，旧版没有目录时查 `command -v html-to-video` 和 `html-to-video --help`。入口缺失或无权限时说明原因并停止。
平台按录制秒数计费。查看帮助不会发起录制。
执行前确认授权和预算。结果不明时先核对，避免重复扣费。
本地开发录制本地页面时会上传整个站点目录。传单个 HTML 文件也会上传其父目录。用独立目录只放必要素材，排除密钥和无关文件。
核对现有画面和配音时长，只提交需要更新的分镜，按 ID 去重。默认工作流逐镜检查 clip_id、ok 和已保存的画面。脚本放在站点目录外，先核实当前沙箱提供该 SDK 入口。保存 video_url。下载失败或结果不明时，先找已有视频，禁止自动换入口重录。
```
