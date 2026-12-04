# 用工作流做视频

[English](with-a-flow.md) · **简体中文**

已发布的工作流（Flow）是一个可复用的视频创作流程：它有自己的 agent 和工具，跑在花生上。工作流视频的工作方式和网页的 Pro 版一样，是对话而不是分镜表。

## 先选形式，再启动工作流

> 「我每周给新手做一条观星短片。找一个已发布的工作流，能把我的观测笔记做成竖屏讲解。先告诉我名称、ID、需要提供什么，不要启动，也不要上传笔记。」

先看实际的工作流介绍。合适再告诉助手：「就用这个工作流，只上传我同意发送的观测笔记。我知道没有分镜报价，运行中可能花积分。如果要选开场，请让我选。」假如卡片让你在星图和实拍夜空中选一个，可以答：「先看夜空，说到星座名时再切星图。」助手在原项目里回复，跟进这一轮对话和后台任务。完成后让它导出一版给你看。如果星座标签看不清，就在工作流对话里提出修改，不用标准版的逐镜编辑命令。

## 浏览和开始

```bash
hs flow ls
hs flow show 123
hs project create --flow 123 --script "A short video about space"
```

`hs flow ls` 浏览已发布的库；`--search <text>` 缩小范围。`hs flow show <id>` 显示一个工作流的公开详情。这两个都不需要登录。项目会记住它的工作流；`hs make --pid <pid>` 不能换。

## 对话循环

```bash
hs wait
hs chat answer "in my own words" --raw
hs task ls
```

工作流视频没有分镜表、没有报价、没有方案确认。`hs wait` 在工作流问问题时返回；`hs chat answer` 一次回答一批里的所有问题。`hs chat send` 随时给出指示。`hs task ls` 显示进行中的回复（`run:<run_id>`）和它启动的任何后台任务（`flow:<task_id>`）。

```bash
hs chat send --attach ./notes.pdf "use these facts"
hs task wait flow:<task_id>
```

当没有开放的问题时，或者当工作流在自己的某张卡片上结束了它的回合时，用 `hs chat send` 回答。

## 附件

在工作流视频上，`--material` / `--folder`（创建时最多 100 个文件）和 `--attach`（每条消息最多 100 个）会和消息一起上传，就像在网页上一样，每个最多 2 GB。不会添加到你的素材库，也不会为读取它计费。第一条消息发送的文件都作为文件上传；之后，在 `hs chat send` 和 `hs chat answer` 上，工作流能查看的图片（PNG、JPEG、WebP 最多 5 MB）作为图片上传，其他所有内容作为文件上传。

## 工作流视频没有的东西

- 没有分镜表、报价或 `hs plan confirm`。
- 没有逐镜命令：`hs plan`、`hs clip`、`hs mg`、`hs style`、`hs history` 和 `hs video generate` 在改任何东西之前就拒绝，报 `STANDARD_PROJECT_ONLY`。`hs fast` 也一样：没有优先级可切换。
- `hs publish --submit` 和 `--ai-label` 被拒绝；`hs publish` 返回 B 站上传页面。
- 在 `--json` 里，状态带 `session` 而不是 `has_plan`、`is_fast`、`fast_upgrade_point` 和 `quota_exceeded`。

## 后台工作和队列

一个回复可以启动后台任务，它们在回复结束后继续运行；视频保持 `PRODUCING` 直到它们完成。

```bash
hs task ls
hs task stop flow:<task_id>
hs chat queue
hs chat queue <item_id> --remove
```

当工作流忙时发送的消息在会话队列里等待。`hs chat queue` 列出它们，每个都有自己的 `item_id`；`--remove` 撤回一个，`--text` 改写一个，`--steer` 把一个交给进行中的回复。

## 一条命令

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` 会创建视频并替你跟进生产，但它从不替工作流回答它自己的问题或卡片。工作流提问时，`make` 会以 `FLOW_INPUT_REQUIRED` 停下，列出问题，并打印回答它们的命令：问题是 `hs chat answer`，卡片是 `hs chat send`。跑那条命令，再用它打印的 `hs make --pid <pid>` 继续；它会继续跟进同一个项目。如果又有问题，还会停下来等你；就绪后才下载成片。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 控制分镜表和每个镜头 | [标准版视频](standard.zh.md) |
| 下载或发布成片 | [导出与发布](export-and-publish.zh.md) |
| 上传自己的画面作为附件 | [素材](materials.zh.md) |
| 开发和发布自己的工作流 | [工作流：快速开始](../flows/quickstart.zh.md) |
| 知道什么花积分 | [积分](credits.zh.md) |
