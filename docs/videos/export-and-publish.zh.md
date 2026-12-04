# 导出与发布

[English](export-and-publish.md) · **简体中文**

导出把成片下载到你的电脑。发布把它发到 B 站。

## 下载视频

```bash
hs export --out ./video.mp4
```

等渲染完成并下载成片。导出不花积分，默认没有时间限制。hs 停止等待后，导出会在花生那边继续跑。

```bash
hs export --no-wait
hs task wait export:<task_id>
```

`--no-wait` 提交导出并立即返回它的任务，这时还没下载任何文件。`hs task wait export:<task_id>`
只跟踪一个任务，不下载；`hs export --task <task_id>` 继续等待并在就绪时下载。

```bash
hs export --watermark
hs export --ai-mark
hs export --no-ai-mark
```

`--watermark` 带上花生水印。`--ai-mark` 和 `--no-ai-mark` 保留或去掉那个小的「AI 生成」标记；默认跟随你账号的设置，通常是开启的。

## 预览投稿

```bash
hs publish --title "West Lake" --tag "travel,hangzhou"
```

不带 `--submit` 时，`hs publish` 会导出视频、给出 B 站的上传页面链接，并显示 `--submit` 究竟会投什么。什么都不会真的发出去。标题、分区和封面从 B 站自己的建议里预填，你只改不满意的那些：

| 选项 | 设置什么 |
|---|---|
| `--title <text>` | 标题 |
| `--tag <a,b,c>` | 标签，逗号分隔 |
| `--cover <url>` | 封面 |
| `--set <key>=<value>` | 其他任何 B 站字段，用它自己的名字；转载时 `source` 必填 |
| `--task <task_id>` | 复用已经做过的导出，不再导一次 |

## 发到 B 站

```bash
hs publish --submit --title "West Lake"
```

**这是唯一会让任何东西公开的命令。** 它接受和预览相同的选项，把视频提交到你的 B 站频道等待审核。这一步不能撤销；要下架请用 B 站的创作中心。如果 B 站要求安全验证，hs 会停下来把链接交给你，在浏览器里完成。如果发布途中网络中断，先去创作中心确认，再决定要不要重试。

```bash
hs publish --ai-label on
```

`--ai-label on|off` 设置 B 站投稿的「AI 生成内容」标识。只有用克隆音色配音的视频才允许设置。这个设置留在项目上；不传这个选项就保持原样。

## 工作流视频

在工作流视频上，`hs export` 一样可用，`--watermark`、`--ai-mark`、`--no-ai-mark` 也都有效。`hs publish` 会导出视频并交回 B 站上传页面，和网页上一样，由你在那里投稿。**`--submit` 和 `--ai-label` 在工作流视频上会被拒绝**，报 `STANDARD_PROJECT_ONLY`；AI 生成标识请在上传页面上设。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 一步步做标准版视频 | [标准版视频](standard.zh.md) |
| 用一个已发布的工作流做视频 | [用工作流做视频](with-a-flow.zh.md) |
| 上传自己的画面 | [素材](materials.zh.md) |
| 知道什么花积分 | [积分](credits.zh.md) |
