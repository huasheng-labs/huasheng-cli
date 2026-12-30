# 用工作流做视频

[视频制作](quickstart.md)　·　[English](with-a-flow.en.md)

已发布的工作流（Flow）是一个可复用的视频创作流程：它有自己的 agent 和工具，跑在花生上。工作流视频的工作方式和网页的 Pro 版一样，是对话而不是分镜表。

## 先选形式，再启动工作流

**交给 AI**：先让助手找工作流，把这段发给已接入 hs 的助手：

```text
我每周给新手做一条观星短片。
找一个已发布的工作流，能把我的观测笔记做成竖屏讲解：
用 hs flow ls --search 搜，用 hs flow show 看详情。
先告诉我名称、ID、需要提供什么，
不要启动，也不要上传笔记。
不确定步骤时，先查这篇指南。
hs docs read videos/with-a-flow --lang zh
```

先看实际的工作流介绍。合适再把这段发给助手：

```text
就用工作流［工作流 ID］，
只上传我同意发送的文件：［文件路径］。
我知道没有分镜报价，运行中可能花积分，这一次我同意。
工作流提问或出卡片时把选项原样给我，由我来选。
告诉我项目号。
```

假如卡片让你在星图和实拍夜空中选一个，可以答：「先看夜空，说到星座名时再切星图。」助手在原项目里回复，跟进这一轮对话和后台任务。完成后让它导出一版给你看。如果星座标签看不清，就在工作流对话里提出修改，不用标准版的逐镜编辑命令。

**自己动手**：按下面各节的命令操作。

## 浏览和开始

**交给 AI**：把这段发给已接入 hs 的助手：

```text
用花生的工作流［工作流 ID］做一条视频，
内容是：［你的文稿］。
先用 hs flow show ［工作流 ID］ 告诉我它要什么输入，
等我确认后再用 hs project create --flow 创建项目。
我知道运行中会花积分，这一次我同意。
把项目号告诉我。
```

**自己动手**：

```bash
hs flow ls
hs flow show 123
hs project create --flow 123 --script "A short video about space"
```

`hs flow ls` 浏览已发布的库；`--search <text>` 缩小范围。`hs flow show <id>` 显示一个工作流的公开详情。这两个都不需要登录。项目会记住它的工作流；`hs make --pid <pid>` 不能换。

## 对话循环

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］的工作流在等我回答。
把它的问题或卡片选项原样列给我，不要替我选；
我回答后，问题用 hs chat answer 回，
卡片用 hs chat send 回，
然后跟进这一轮回复和后台任务，再有问题就停下来问我。
```

**自己动手**：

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

**交给 AI**：把这段发给已接入 hs 的助手：

```text
把这些文件发给项目［项目号］的工作流：
［文件路径］，附一句：［你的指示］。
只发我列出的文件，不要加进素材库。发完跟进它的回复。
```

**自己动手**：用 `hs chat send --attach <file> "<message>"` 发送。

在工作流视频上，`--material` / `--folder`（创建时最多 100 个文件）和 `--attach`（每条消息最多 100 个）会和消息一起上传，就像在网页上一样，每个最多 20 GB。不会添加到你的素材库，也不会为读取它计费。第一条消息发送的文件都作为文件上传；之后，在 `hs chat send` 和 `hs chat answer` 上，工作流能查看的图片（PNG、JPEG、WebP 最多 5 MB）作为图片上传，其他所有内容作为文件上传。

## 工作流视频没有的东西

- 没有分镜表、报价或 `hs plan confirm`。
- 没有逐镜命令：`hs plan`、`hs clip`、`hs mg`、`hs style`、`hs history` 和 `hs video generate` 在改任何东西之前就拒绝，报 `STANDARD_PROJECT_ONLY`。`hs fast` 也一样：没有优先级可切换。
- `hs publish --submit` 和 `--ai-label` 被拒绝；`hs publish` 返回 B 站上传页面。
- 在 `--json` 里，状态带 `session` 而不是 `has_plan`、`is_fast`、`fast_upgrade_point` 和 `quota_exceeded`。

## 后台工作和队列

**交给 AI**：把这段发给已接入 hs 的助手：

```text
查一下项目［项目号］还有哪些后台任务和排队中的消息
（hs task ls、hs chat queue），列给我看。
要停掉任务或撤回消息，先问我。
```

**自己动手**：用下面的命令查看和管理。

一个回复可以启动后台任务，它们在回复结束后继续运行；视频保持 `PRODUCING` 直到它们完成。

```bash
hs task ls
hs task stop flow:<task_id>
hs chat queue
hs chat queue <item_id> --remove
```

当工作流忙时发送的消息在会话队列里等待。`hs chat queue` 列出它们，每个都有自己的 `item_id`；`--remove` 撤回一个，`--text` 改写一个，`--steer` 把一个交给进行中的回复。

## 一条命令

**交给 AI**：把这段发给已接入 hs 的助手：

```text
用工作流［工作流 ID］和 hs make 做一条视频，
内容是：［你的文稿］，导出到 ./video.mp4。
我同意这次运行花积分。
它停在 FLOW_INPUT_REQUIRED 时，
把问题原样给我，由我回答，
再用它打印的命令继续同一个项目，不要重新开始。
完成后告诉我文件路径和项目号。不要投稿。
```

**自己动手**：

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` 会创建视频并替你跟进生产，但它从不替工作流回答它自己的问题或卡片。工作流提问时，`make` 会以 `FLOW_INPUT_REQUIRED` 停下，列出问题，并打印回答它们的命令：问题是 `hs chat answer`，卡片是 `hs chat send`。跑那条命令，再用它打印的 `hs make --pid <pid>` 继续；它会继续跟进同一个项目。如果又有问题，还会停下来等你；就绪后才下载成片。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 控制分镜表和每个镜头 | [标准版视频](standard.md) |
| 下载或发布成片 | [导出与发布](export-and-publish.md) |
| 上传自己的画面作为附件 | [素材](materials.md) |
| 开发和发布自己的工作流 | [用 hs 开发工作流](../flows.md) |
| 知道什么花积分 | [积分](credits.md) |
