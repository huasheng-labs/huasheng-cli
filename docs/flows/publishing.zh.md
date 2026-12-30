# 发布

[Flow 开发](../flows.md)　·　[English](publishing.en.md)

提交前先[检查包内容并写好详情页](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/publishing.md)。`hs flow pack` 只检查和打包。下面的审核和公开流程从 hs 0.7.6 开始采用。用 `hs version` 确认版本，运行 `hs docs read flows/publishing --lang zh` 查看本机说明。

> **只查进度时**　用 `hs flow show <flow-id>` 查看状态，或在原工程目录运行 `hs flow publish --resume` 跟进上次提交。再次提交或编辑可能替换仍在审核的版本。

## 一次发布走完的几步

1. `hs flow publish` 把包装好、上传、提交审核。
2. **机器审核**检查包的结构、清单、沙箱规格和依赖，通常几秒出结果，不通过会给出原因。
3. **人工审核**。机审通过后，花生人工确认它能不能进工作流库。**这时你已经可以用这个版本做视频**，别人还不能。
4. **待公开**。人工审核通过后，版本等你来公开；发布时带了 `--auto-release` 则通过后直接公开。
5. **公开**。`hs flow release <flow-id>` 把一个审核通过的版本设为公开版本，网站上所有人都能用。

| 发布时 | 人工审核通过后 | 谁能用 |
|---|---|---|
| 不带 `--auto-release`（默认） | 待公开 | 只有你。先自己用它做一条视频看效果 |
| 带 `--auto-release` | 直接公开 | 网站上所有人 |

第一次测试建议保留默认设置，先查看审核状态，再[用新版试做一条视频](#用自己的工作流测一条视频)，满意后再[公开](#公开下架与再次发布)。

## 第一次发布

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
把工程目录［工程路径］里的工作流发布一个新版本，
不要自动公开。
先运行 hs docs read flows/publishing --lang zh。
停掉这个工程的 hs flow dev 会话，用 hs flow publish 发布，
第一次发布要带 --cover ［封面图片］ --name ［名称］ --summary ［简介］，
不要加 --auto-release。
发布后告诉我 flow_id、version_code 和 stage；
如果是 reviewing，稍后用 hs flow publish --resume 跟进。
```

**自己动手**：在工程目录停掉 dev 会话后发布。`publish` 会重新打包，并把 `DESCRIPTION.md` 作为工作流的详情页发出去。第一次发布需要 `--cover`（图片文件或地址）、`--name` 和 `--summary`：

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

想审核通过后直接公开给所有人，要你明确同意。

**交给 AI**：

```text
我同意这次发布在审核通过后直接公开给所有人：
用 hs flow publish 加 --auto-release 发布
工程目录［工程路径］里的工作流。
发布后告诉我 flow_id、version_code 和 stage。
```

**自己动手**：

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "One-minute explainer" --auto-release
```

一个工作流对你来说只有两个版本：**公开版**（大家在用的；还没公开过就没有）和**新版本**（你最新提交、比公开版新的那一个，最多一个）。发布返回工作流 ID（`flow_id`）、版本号（`version_code`）和新版本的审核阶段（`stage`），和网页上的状态一致：

| `stage` | 网页与 `hs flow ls --mine` 显示 | 什么意思 |
|---|---|---|
| `reviewing` | Checking（检查中） | 机器审核正在检查包；`stale: true` 表示比平时慢，可以直接重新发布 |
| `in_review` | In review（审核中） | 机审通过，花生人工审核中；你已经可以用它建项目 |
| `approved` | Pending publish（待公开） | 审核通过；只有你能用，运行 `hs flow release <flow-id>` 公开 |
| `public` | Live（已公开） | 公开版本；所有人能用它创建项目 |

更早的版本只在版本记录里显示，你不能再操作：`history` 是 History（历史版本，以前通过、现在不是公开版），`rejected` 是 Rejected（审核失败），`superseded` 是 Superseded（已被取代）。要回到旧版本请联系花生。

没通过时查看 `publish` 报错里的 `review_source` 和可见的 `review_reason`。

| 错误码 | 谁决定 | 怎么办 |
|---|---|---|
| `FLOW_REVIEW_REJECTED` | 机器审核 | 按理由修改包，再发布 |
| `FLOW_REVIEW_DECLINED` | 人工审核 | 看理由，修改后重新发布 |
| `FLOW_REVIEW_REVOKED` | 管理员撤销了通过 | 看理由，修改后重新发布 |
| `FLOW_REVIEW_FAILED` | 花生的审核服务出错，不是包的问题 | 直接重新发布 |

新版本还没公开（检查中、审核中或待公开）时可以直接重新发布：再发布的版本取代它，被取代的版本不再审核、也不能再公开，结果里的 `superseded_version` 写明被取代的是哪一版。

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
查一下我的工作流［工作流 ID］发布到哪一步了：
在工程目录用 hs flow publish --resume 跟进审核，
或者用 hs flow show ［工作流 ID］、hs flow ls --mine 查看。
告诉我 version_code、stage，
没通过时告诉我 review_source 和可见的 review_reason。
不要重新发布。
```

**自己动手**：如果返回 `reviewing`，稍后运行 `hs flow publish --resume` 跟进审核。它不会重新打包、上传或提交新版本。用 `hs flow show <flow-id>` 或 `hs flow ls --mine` 查看当前状态：对你自己的工作流，`show` 总是显示最新版本的状态和没通过的理由，已有公开版本时也一样。

## 用自己的工作流测一条视频

新版本通过机审、进入审核中或待公开状态后，作者即可试用。**试做视频会消耗积分。** 用 `hs account` 核对余额，再决定是否继续。

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
用我的工作流［工作流 ID］的新版本测一条视频：
用 hs make --flow ［工作流 ID］ --new-version，
内容是：［测试文稿］，导出到 ./test.mp4。
我同意这次测试花积分。
工作流提问时把问题原样给我，由我回答。
完成后告诉我文件路径、项目号和实际花费。
不要公开这个工作流。
```

**自己动手**：工作流还没有公开版本时，`hs make --flow <flow-id>` 直接用新版本建项目：

```bash
hs make --flow 123 --script "Three facts about the West Lake" --out ./test.mp4
```

已有公开版本时，`hs make --flow <flow-id>` 默认用公开版本，和别人用到的一样。要测新版本，加 `--new-version`（只有作者和花生的内部审核人员能用；新版本还在检查、审核失败或没有新版本时会报 `FLOW_VERSION_NOT_USABLE`）：

```bash
hs make --flow 123 --new-version --script "Three facts about the West Lake" --out ./test.mp4
```

`hs project create --flow <flow-id> --new-version` 也可以。

## 公开、下架与再次发布

**交给 AI**：测试满意、决定公开时，把这段发给编程助手：

```text
我已经测过了，
同意把工作流［工作流 ID］的新版本公开给所有人。
运行 hs flow release ［工作流 ID］，
然后告诉我 version_code 和 stage。
```

**自己动手**：

- **公开**：`hs flow release <flow-id>` 把新版本设为公开版本，网站上立刻生效。不用选版本：只有新版本审核通过（待公开）后才能公开，更早的版本不能公开。新版本还在检查中、审核中、审核失败，或者没有新版本时，命令报 `FLOW_NOTHING_TO_RELEASE` 并说明是哪一种，什么都不改。只有作者能做。
- **下架**：由花生操作。下架后 `hs flow show <flow-id>` 和 `hs flow ls --mine` 显示 `Taken down` 和理由；别人看不到、用不了，你也不能公开任何版本（`hs flow release <flow-id>` 报 `FLOW_TAKEN_DOWN`），需要花生恢复。
- **再次发布**：从同一个目录发布会加新版本，工作流 ID 不变；新版本公开之前，现在的公开版本保持不变。

```bash
hs flow release 123
```

其余命令（`hs flow edit <flow-id> --summary <text>`、`hs flow rm <flow-id>`）见[命令参考](../reference/cli.md#工作流)。
