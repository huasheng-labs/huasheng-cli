# 一步步做标准版视频

[视频制作](quickstart.md)　·　[English](standard.en.md)

标准版编辑器会给你一份分镜表，让你在扣费前先看；确认之后可以逐镜修改。这页讲从想法到成片的每一步，每一步都给出可以直接发给助手的话和自己运行的命令。助手不确定怎么做时，可以运行 `hs docs read videos/standard --lang zh` 读这一页。

## 先跟助手说想怎么剪

**交给 AI**：把这段发给已接入 hs 的助手：

```text
给第一次游西湖的人做一条竖屏步行指南，
分三个场景：湖面、长堤、桥。地名要留够时间让人看清。
先把分镜和报价给我，不要开工。
```

让助手把每一幕和对应旁白并排列出来。第二幕有没有说清楚该往哪走？方案和报价都合适，再同意制作。成片后只改有问题的地方：「第二个镜头是天际线。现有备选里有没有长堤的画面？挑两个给我看，旁白不变。」看图选，不要只看名字。让助手换上你选的画面，再导出新版；换音色或付费生成画面要另外决定。

**自己动手**：按下面各节的命令一步步做。

## 创建项目

**交给 AI**：把这段发给已接入 hs 的助手：

```text
用花生标准版做一条视频，文稿是：
［你的文稿或一句话需求］。
不确定步骤就先运行 hs docs read videos/standard --lang zh。
创建项目后把项目号告诉我，等它规划出分镜方案。
只做草案，不要确认方案（确认会花积分）。
```

**自己动手**：

```bash
hs project create --script "Three little-known facts about Hangzhou's West Lake"
hs use 123456789012345
```

给一句话，它会问你几个问题。给完整文稿，它直接开始规划。`hs use` 记住项目 id，之后的命令可以不写 `--pid`。

```bash
hs project create --audio ./narration.m4a    # 你的录音就是配音
```

## 回答问题

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］在问问题。把问题和选项原样列给我；
我回答后，用 hs chat answer 一次答完这一批，
再接着等下一步。
我在需求里已经说清楚的可以直接答，但要告诉我你答了什么。
```

**自己动手**：

```bash
hs wait
hs chat answer "Keep it light and fast"
```

`hs wait` 在花生需要你的时候返回：一个问题、分镜表、完成，或失败。一个 `hs chat answer` 调用回答一批里的每个问题，然后再 wait。

## 看方案和报价

**交给 AI**：把这段发给已接入 hs 的助手：

```text
给我看项目［项目号］的分镜方案和制作报价：
运行 hs plan confirm --estimate，
把每一幕和对应旁白并排列出来，
再告诉我报价和我的积分余额。
只看，不要确认。
如果只有制作简报，告诉我还看不到哪些细节。
```

**自己动手**：

```bash
hs plan confirm --estimate
```

这会显示当前方案和制作报价，不会确认方案。如果只看到制作简报，说明还没有详细分镜。需要调整就先提出修改，再看更新后的方案和报价，最后决定是否开工。

## 确认方案

**交给 AI**：把这段发给已接入 hs 的助手：

```text
我同意按刚才的报价（［报价］积分）
确认项目［项目号］的方案并开始制作。
确认后跟进进度，到 READY 时告诉我，
再用 hs account bill --pid ［项目号］ 查询项目实扣。
若项目实扣暂不可用，请告诉我。
```

**自己动手**：

```bash
hs plan confirm
```

**这会花积分，并且不能撤销。** 它会启动制作。确认时显示的是预估积分。首次生产按实际使用计费，不会超过报价。

## 跟着生产进度

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］在制作中。
帮我看进度，到 READY 或出错时告诉我；
出错就先说原因，不要重新提交，也不要另建项目。
```

**自己动手**：

```bash
hs wait
```

花生逐镜渲染。等到完成，或者修改已经做好的镜头。

## 编辑分镜

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］的第［镜头号］个镜头有问题。
改旁白就改成：［新旁白］。
换画面就用 hs clip candidates 列出备选，
告诉我每个画的是什么，
等我选好再用 hs clip pick 换上，旁白不变。
不要付费生成新画面。
改完告诉我配音和画面有没有跟着更新。
```

**自己动手**：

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

**交给 AI**：把这段发给已接入 hs 的助手：

```text
调整项目［项目号］的外观：
［画幅、字幕、背景音乐等要求］，这些可以直接改。
如果要换配音，先用 hs voice ls 找到［音色名］，
再用 hs style voice ［音色 ID］ --estimate 报价，
和我的积分余额一起给我看，等我同意再换。
```

**自己动手**：

```bash
hs style
hs style aspect 9:16
hs style voice 磁性男音
hs style bgm off
```

画幅、音色、语速、字幕和音乐。开始生产之后换音色会把每个分镜重新配音，按字数扣积分；`hs style voice <id> --estimate` 先报价。

## 动效

**交给 AI**：把这段发给已接入 hs 的助手：

```text
给项目［项目号］第［镜头号］个镜头加一个动画：
［要展示的内容］。
用 hs mg add 提出请求，然后等它做完，
告诉我新动画的 ID 和效果。
不满意的动画先隐藏，不要删除。
```

**自己动手**：

```bash
hs mg ls
hs mg show 12345
hs mg hide 12345
```

列出、显示或隐藏动画。`hs mg add --clip 3 "a bar chart"` 和 `hs mg edit 12345 "make the title larger"` 让花生添加或修改一个；它们是对话里的请求，所以之后跟 `hs wait`。

## 撤销和历史

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］刚才那次修改不对。
先用 hs history ls 列出最近的编辑给我看，
再撤销一步，告诉我现在的状态。
我知道撤销不会退还已经花掉的积分。
```

**自己动手**：

```bash
hs history ls
hs history undo
hs history goto 2
```

`undo` 和 `redo` 一次走一步编辑。`goto` 跳到你的某条指令之后。生产完成后出现检查点。

## 导出

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］到 READY 后导出 MP4 到［本地路径］，
告诉我文件路径。导出不花积分。不要投稿。
```

**自己动手**：

```bash
hs export --out ./video.mp4
```

项目到 `READY` 后导出。导出不花积分；水印、AI 生成标记和投稿见[导出与发布](export-and-publish.md)。

## 项目状态

**交给 AI**：拿不准下一步时，把这段发给助手：

```text
查一下项目［项目号］现在是什么状态，告诉我下一步该做什么。
只读，不要改任何东西。
```

**自己动手**：运行 `hs project show <pid>`，按下表处理。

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
| 用一个已发布的工作流做视频 | [用工作流做视频](with-a-flow.md) |
| 上传自己的画面 | [素材](materials.md) |
| 导出或发布视频 | [导出与发布](export-and-publish.md) |
| 知道什么花积分 | [积分](credits.md) |
| 用一条命令做视频 | [快速开始](quickstart.md) |
