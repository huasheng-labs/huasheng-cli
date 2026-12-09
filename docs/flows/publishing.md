# 发布

[English](publishing.en.md) · **简体中文**

发布前怎么检查包、写详情页和管理版本，见 huasheng-flows 仓库里的指南：

<https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/publishing.md>

## 一次发布走完的几步

1. `hs flow publish` 把包装好、上传、提交审核。
2. **机器审核**检查包的结构、清单、沙箱规格和依赖。几分钟内出结果，不通过会给出原因。
3. **人工审核**。公开给所有人的工作流要过这一关：花生运营会确认它能不能进工作流库。
4. **公开**。过审后有两种落法，取决于发布时有没有勾「自动公开」：

| 发布时 | 过审后 | 谁能用 |
|---|---|---|
| 不带 `--auto-release`（默认） | 仅自见 | 只有你。先自己用它做一条视频看效果 |
| 带 `--auto-release` | 直接公开 | 网站上所有人 |

**做视频测试就用默认的仅自见**：发布后它已经是一个正式的版本，只是别人看不到。自己试过没问题，再公开：

```bash
hs flow release 123
```

## 第一次发布

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
把工程目录［工程路径］里的工作流发布成仅自见版本。先运行 hs docs read flows/publishing --lang zh。停掉这个工程的 hs flow dev 会话，用 hs flow publish 发布，第一次发布要带 --cover ［封面图片］ --name ［名称］ --summary ［简介］，不要加 --auto-release。发布后告诉我 flow_id、version_code 和 stage；如果是 reviewing，稍后用 hs flow publish --resume 跟进。
```

**自己动手**：在工程目录停掉 dev 会话后发布。`publish` 会重新打包，并把 `DESCRIPTION.md` 作为工作流的详情页发出去。第一次发布需要 `--cover`（图片文件或地址）、`--name` 和 `--summary`：

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

想过审后直接公开给所有人，要你明确同意。

**交给 AI**：

```text
我同意这次发布在过审后直接公开给所有人：用 hs flow publish 加 --auto-release 发布工程目录［工程路径］里的工作流。发布后告诉我 flow_id、version_code 和 stage。
```

**自己动手**：

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "One-minute explainer" --auto-release
```

发布返回工作流 ID（`flow_id`）、版本号（`version_code`）和审核阶段（`stage`）：

| `stage` | 什么意思 |
|---|---|
| `reviewing` | 机器审核正在检查包 |
| `self-only` | 通过审核；只有你能用，`hs flow release <flow-id>` 之后别人才能用 |
| `staged` | 通过审核；等花生审核通过后公开 |
| `listed` | 已在花生网站上线；所有人能用它创建项目 |
| `rejected` | 审核拒绝了这个版本；`review_reason` 说为什么 |

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
查一下我的工作流［工作流 ID］发布到哪一步了：在工程目录用 hs flow publish --resume 跟进审核，或者用 hs flow show ［工作流 ID］、hs flow ls --mine 查看。告诉我 version_code、stage，被拒绝时把 review_reason 原样给我。不要重新发布。
```

**自己动手**：如果返回 `reviewing`，稍后运行 `hs flow publish --resume` 跟进审核。它不会重新打包、上传或提交新版本。用 `hs flow show <flow-id>` 或 `hs flow ls --mine` 查看当前状态。

## 用自己的工作流测一条视频

仅自见版本就是给你测试用的。

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
用我的仅自见工作流［工作流 ID］测一条视频：用 hs make --flow ［工作流 ID］，内容是：［测试文稿］，导出到 ./test.mp4。我同意这次测试花积分。工作流提问时把问题原样给我，由我回答。完成后告诉我文件路径、项目号和实际花费。不要公开这个工作流。
```

**自己动手**：工作流还没有公开版本时，`hs make --flow <flow-id>` 直接用它建项目：

```bash
hs make --flow 123 --script "Three facts about the West Lake" --out ./test.mp4
```

测试满意后公开；公开之后 `hs make --flow 123` 用的就是网站上的公开版本。

工作流已经公开、你又在测下一个版本时，`hs make --flow <flow-id>` 仍然用公开版本，免得把别人在用的入口换成没验证的新版。要测新版本就用 `hs flow dev`。

## 公开、撤回与再次发布

**交给 AI**：测试满意、决定公开时，把这段发给编程助手：

```text
我已经用仅自见版本测过了，同意把工作流［工作流 ID］公开给所有人。运行 hs flow release ［工作流 ID］，然后告诉我 version_code、stage 和 live_on_website。
```

**自己动手**：

- **公开**：`hs flow release <flow-id>` 把仅自见的版本转正，网站上立刻生效。只有作者能做。
- **下架**：由花生运营操作。下架期间新版本照样能过审，但不会公开；需要运营重新上架。
- **再次发布**：从同一个目录发布会加新版本，工作流 ID 不变；新版本过审并公开之前，现在线上的版本继续线上。

其余命令（`hs flow edit <flow-id> --summary <text>`、`hs flow rm <flow-id>`）见[命令参考](../reference/cli.md#工作流)。
