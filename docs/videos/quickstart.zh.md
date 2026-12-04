# 做第一个视频

[English](quickstart.md) · **简体中文**

一条命令做出成片。这页讲这个；后面几节讲怎么自己控制每一步。

## 一条命令

```bash
hs make --script "Three little-known facts about Hangzhou's West Lake" --out ./out.mp4
```

`hs make` 替你跑完整个流程：回答 agent 的问题，确认分镜表，等制作完成，下载成片。

```bash
hs make --script @script.txt --out ./video.mp4              # 文稿来自文件
hs make --audio ./narration.m4a --out ./video.mp4           # 你的录音就是配音
hs make --script "Song dynasty tea whisking" --mode mg      # 动画，不用实拍画面
hs make --pid 123456789012345 --mode auto                   # 从停的地方继续
```

`--mode` 决定怎么造视频：`clip` 从实拍画面里剪，`mg` 加动画，`auto`（默认）让花生决定。

**`hs make` 会替你确认分镜表，这会花积分。** 这就是「一条命令」的意思；它会打印花了多少。如果想在扣费前先看分镜表和报价，走下面的分步路径。如果 `make` 在某处停了，它会打印从那里继续的命令。复制那一行，别重跑原来的命令，那会开第二个视频。

可选的项目语言：在 `hs project create` 或一个新的 `hs make --script "..."` / `hs make --audio <file>` 请求上用 `--locale en-US` 或 `--locale zh-CN`。`en-US` 做英文视频；不填就是中文。`hs make --pid <pid>` 用视频自己的语言继续，不接受 `--locale`。

## 用工作流

如果一个已发布的工作流正好做你要的那类视频，点名让它来处理：

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` 会创建视频并跟进生产，但它从不替工作流回答它自己的问题或卡片。工作流提问时，`make` 会以 `FLOW_INPUT_REQUIRED` 停下，并打印回答它的命令。见[用工作流做视频](with-a-flow.zh.md)。

## 花之前先看

想只看报价、不开始制作，请走分步路径。下面两条命令支持 `--estimate`；`hs make` 本身不支持：

```bash
hs plan confirm --pid <pid> --estimate
hs material add ./clip.mp4 --estimate
```

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 自己控制分镜表和每个镜头 | [标准版视频](standard.zh.md) |
| 跟工作流对话，而不是让 `make` 代劳 | [用工作流做视频](with-a-flow.zh.md) |
| 上传自己的画面 | [素材](materials.zh.md) |
| 导出或发布成片 | [导出与发布](export-and-publish.zh.md) |
| 知道什么花积分 | [积分](credits.zh.md) |
