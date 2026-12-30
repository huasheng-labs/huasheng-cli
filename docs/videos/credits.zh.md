# 积分

[视频制作](quickstart.md)　·　[English](credits.en.md)

做视频花积分。这页讲什么花积分、怎么先看价格、哪些步骤不能撤回。

## 让报价帮你做选择

**交给 AI**：把这段发给已接入 hs 的助手：

```text
项目［项目号］这版旁白太正式。
这个标准版视频已经做好了，现在换成［音色名］要花多少？
用 hs style voice ［音色 ID］ --estimate 报价，
再和我的积分余额对一下，先不要换。
```

告诉助手你想给哪个音色询价。你应该看到余额，以及**所有镜头重新配音**的报价，不是只改你不喜欢的那一句。如果不划算，就保留原音色。合适的话，只同意给这个项目换成这个音色；听过结果，再核对最近一轮的账单。撤销修改不会退还积分。对启动工作流这类不能先报价的操作，「先看看多少钱」不等于同意先跑一遍再看账单。

**自己动手**：用下面「先看价格」表里的 `--estimate` 命令报价，再决定是否执行。

## 什么花积分

命令做它的动词说的事，包括花积分。它会报花了多少。没有任何命令问「你确定吗」。

这些花积分：

| 命令 | 为什么花 |
| :--- | :--- |
| `hs plan confirm` | 确认分镜表：制作开始 |
| `hs make` | 标准版会替你确认分镜表；确认方案的报价不是整次操作的总价，请以账单为准。工作流视频没有确认分镜表这一步。 |
| `hs fast on` | 优先处理 |
| `hs video generate …` | 给一个分镜生成 AI 视频 |
| `hs style voice <id>` | 制作完成后换配音：每个分镜重新配音 |
| `hs material add <files>` | 往素材库加视频：花生会分析它 |

其他大多数步骤按花生实际做的工作计费，所以没法提前报价。工作流视频由工作流边做边扣。

## 先看价格

**交给 AI**：把这段发给已接入 hs 的助手：

```text
我想［要做的操作，例如给项目加素材、确认方案、开优先处理］。
先用对应命令加 --estimate 报价，
和我的积分余额一起给我看，等我同意再执行。
不能报价的操作，先告诉我，不要先跑再看账单。
```

**自己动手**：加 `--estimate` 看价格。它不改任何东西：

| 在你做这个之前… | 先用这个看 |
| :--- | :--- |
| `hs material add <files>` | `hs material add <files> --estimate` |
| `hs plan confirm` | `hs plan confirm --estimate` |
| `hs video generate …` | `hs video generate … --estimate` |
| `hs style voice <id>` | `hs style voice <id> --estimate` |
| `hs fast on` | `hs fast on --estimate`（和 `hs fast` 一样） |
| `hs project rm <pid>` | `hs project show <pid>` |
| `hs publish --submit` | `hs publish`（同样的选项，不发布） |

## 什么不能撤回

四步不能撤销：

- `hs plan confirm`
- 视频已排队时的 `hs fast on`
- `hs project rm`
- `hs publish --submit`

已花的积分不退。这包括制作完成后换配音（`hs style voice`）：修改可以从检查点撤销，但积分不退。

## 看花了多少

**交给 AI**：把这段发给已接入 hs 的助手：

```text
查一下我的花生积分：运行 hs account 告诉我余额和会员情况，
再用 hs account bill --type out 列出最近的花费；
如果给了项目号［项目号］，
再用 hs account bill --pid ［项目号］
查看项目实扣和 Geo 用量，
加 --run latest 核对最近一轮的工具扣款和 Geo 用量。只读。
```

**自己动手**：

```bash
hs account                    # 余额和会员
hs account bill               # 积分花在哪了
hs account bill --pid <pid>                   # 项目实扣与 Geo 用量
hs account bill --pid <pid> --run latest      # 当前轮次或最近一轮
hs account bill --pid <pid> --run <run_id>    # 指定轮次
```

项目实扣包含模型和工具费用。轮次账单只列能归到这一轮的工具扣款，不能再加到项目实扣上。工具扣款逐笔取整数积分，例如 0.79 积分可能显示为 0。其他工具的扣款笔数仍包含这类记录。核对实际花费请看项目实扣。

Geo 每成功返回一页或一块数据计一次请求，免费读取和重复读取都计数。按操作和数据集可查看请求数、行数、像元数、字节数。加 `--json` 后，`usage.project_cost_cent` 除以 100 就是项目实扣积分，`usage.geo.user_cost` 是 Geo 扣款积分。`null` 表示暂时查不到。`--limit` 只影响最近的账单记录。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 做视频，确认前先看价格 | [标准版视频](standard.md) |
| 加自己的画面 | [素材](materials.md) |
| 查一条命令 | [命令参考](../reference/cli.md) |
