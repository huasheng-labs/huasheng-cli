# 一步步做标准版视频

[English](standard.md) · **简体中文**

标准版编辑器会给你一份分镜表，让你在扣费前先看；确认之后可以逐镜修改。这页讲从想法到成片的每一步。

## 先跟助手说想怎么剪

> 「给第一次游西湖的人做一条竖屏步行指南，分三个场景：湖面、长堤、桥。地名要留够时间让人看清。先把分镜和报价给我，不要开工。」

让助手把每一幕和对应旁白并排列出来。第二幕有没有说清楚该往哪走？方案和报价都合适，再同意制作。成片后只改有问题的地方：「第二个镜头是天际线。现有备选里有没有长堤的画面？挑两个给我看，旁白不变。」看图选，不要只看名字。让助手换上你选的画面，再导出新版；换音色或付费生成画面要另外决定。

## 创建项目

```bash
hs project create --script "Three little-known facts about Hangzhou's West Lake"
hs use 123456789012345
```

给一句话，它会问你几个问题。给完整文稿，它直接开始规划。`hs use` 记住项目 id，之后的命令可以不写 `--pid`。

```bash
hs project create --audio ./narration.m4a    # 你的录音就是配音
```

## 回答问题

```bash
hs wait
hs chat answer "Keep it light and fast"
```

`hs wait` 在花生需要你的时候返回：一个问题、分镜表、完成，或失败。一个 `hs chat answer` 调用回答一批里的每个问题，然后再 wait。

## 看方案和报价

```bash
hs plan confirm --estimate
```

这会显示当前方案和制作报价，不会确认方案。如果只看到制作简报，说明还没有详细分镜。需要调整就先提出修改，再看更新后的方案和报价，最后决定是否开工。

## 确认方案

```bash
hs plan confirm
```

**这会花积分，并且不能撤销。** 它会启动制作。确认时显示的是预估积分。首次生产按实际使用计费，不会超过报价。

## 跟着生产进度

```bash
hs wait
```

花生逐镜渲染。等到完成，或者修改已经做好的镜头。

## 编辑分镜

```bash
hs clip ls
hs clip show 3
hs clip edit 3 --text "New narration for this clip"
```

改文案、拆分或合并镜头。配音和画面是否自动更新取决于视频的 `auto-dub` 和 `sync` 设置（`hs style`）。

```bash
hs clip candidates 3
hs clip pick 3 --candidate 2
```

换一个镜头的画面。`candidates` 显示其他选项；`pick` 应用其中一个。

```bash
hs clip pick 3 --file ./my-footage.mp4
```

用自己的画面替代这个镜头。免费。

## 设置外观和声音

```bash
hs style
hs style aspect 9:16
hs style voice 磁性男音
hs style bgm off
```

画幅、音色、语速、字幕和音乐。开始生产之后换音色会把每个分镜重新配音，按字数扣积分；`hs style voice <id> --estimate` 先报价。

## 动效

```bash
hs mg ls
hs mg show 12345
hs mg hide 12345
```

列出、显示或隐藏动画。`hs mg add --clip 3 "a bar chart"` 和 `hs mg edit 12345 "make the title larger"` 让花生添加或修改一个；它们是对话里的请求，所以之后跟 `hs wait`。

## 撤销和历史

```bash
hs history ls
hs history undo
hs history goto 2
```

`undo` 和 `redo` 一次走一步编辑。`goto` 跳到你的某条指令之后。生产完成后出现检查点。

## 项目状态

| 状态 | 意思 | 做什么 |
|---|---|---|
| `QUEUED` | 排队等待 | `hs fast on --estimate` 显示优先费用；`hs fast on` 切换 |
| `PLANNING` | 花生在思考或工作 | 等待 |
| `PAUSED` | 它问了你一个问题 | `hs chat answer "…"` |
| `PLAN_READY` | 分镜表准备好；还没扣费 | `hs plan confirm --estimate`，然后 `hs plan confirm` |
| `PRODUCING` | 逐镜渲染中 | 等待，或编辑已经做好的镜头 |
| `READY` | 完成 | `hs export` 或 `hs publish` |
| `FAILED` | 出错了 | `hs project show` 在 `reason` 里解释原因 |
| `UNSUPPORTED` | 这个视频不是花生 AI 做的，或 hs 判断不出它是什么 | 去花生网站上打开；如果是判断不出，先升级 hs |

`hs wait` 在 `PAUSED`、`PLAN_READY`、`READY` 和 `FAILED` 时停止。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 用一个已发布的工作流做视频 | [用工作流做视频](with-a-flow.zh.md) |
| 上传自己的画面 | [素材](materials.zh.md) |
| 导出或发布视频 | [导出与发布](export-and-publish.zh.md) |
| 知道什么花积分 | [积分](credits.zh.md) |
| 用一条命令做视频 | [快速开始](quickstart.zh.md) |
