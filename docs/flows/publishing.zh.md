# 发布

[English](publishing.md) · **简体中文**

发布让工作流在花生上可用，别人能用它。这页讲命令、审核状态、版本和更新。

## 打包和检查

发布前，停掉 dev 会话并打包：

```bash
hs flow pack
```

`pack` 打印检查结果和包内容。确保没有凭据、用户数据、项目数据或私有素材进去。它也检查 `DESCRIPTION.md` 存在且不再是模板。

可以让编程助手做发布前检查，但不要把检查当成发布授权：「读 `hs flow pack --json` 的完整文件清单和检查结果，把 MCP 入口逐一对应到包里的文件。标出疑似私有素材、凭据或测试项目数据的路径，不要打印内容。到这里就停，不要发布。」自己复核它列出的可疑路径和警告；打包检查通过不等于工作流已上架。

## 发布

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

第一次发布需要 `--cover`（图片文件或地址）、`--name` 和 `--summary`。`publish` 会再打包一次，不接受打包好的 ZIP 参数。它把 `DESCRIPTION.md` 作为工作流的详情页（描述和使用方法）发出去。

发布返回工作流 ID 和版本信息：

```json
{
  "flow_id": "12345",
  "version_id": "v1",
  "version_code": 1,
  "status": "reviewing",
  "stage": "reviewing"
}
```

## 审核状态

| `stage` | 什么意思 |
|---|---|
| `reviewing` | 机器审核正在检查包 |
| `staged` | 通过审核；等运营上架到网站 |
| `listed` | 在花生网站上线；用户能用它创建项目 |
| `rejected` | 审核拒绝了这个版本；`review_reason` 说为什么 |

如果 `publish` 返回 `reviewing`，稍后跑这个检查进度：

```bash
hs flow publish --resume
```

检查结果：

```bash
hs flow show <flow-id>
hs flow ls --mine
```

`ls --mine` 显示你的工作流和它们当前状态：「审核中」、「等待上架」、「已上线」等。

## 使用已发布的工作流

运营上架之前，谁都不能用它创建视频，包括你。`hs make --flow <flow-id>` 和 `hs project create --flow <flow-id>` 会停在 `FLOW_NOT_LISTED`。上架前继续用 `hs flow dev` 测试。

上架后，用户能用 `hs flow ls` 找到它，用它做视频：

```bash
hs make --flow <flow-id> --script @brief.txt --out ./video.mp4
```

## 版本

从同一个目录再次发布会加新版本：

```bash
# 修了个 bug，改了业务逻辑
hs flow publish
```

工作流保持同一个 ID。新版本再走一次审核。审核期间，之前的线上版本继续线上。新版本通过后，替换旧版本。

每个版本有自己的 `version_code`（1、2、3...）。用户的现有项目继续跑创建时的版本；新项目拿最新线上版本。

## 编辑展示字段

不改代码，只改摘要、名称、封面或其他展示字段：

```bash
hs flow edit <flow-id> --summary "New summary text"
hs flow edit <flow-id> --cover ./new-cover.png
hs flow edit <flow-id> --description DESCRIPTION.md
```

展示改动作为纯内容版本发布，走审核。工作流保持当前展示，直到改动通过。

## 删除

```bash
hs flow rm <flow-id>
```

永久删除工作流。这不能撤销。用户的现有项目继续工作，但不能创建新项目。不要用它临时下架工作流。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 理解项目布局 | [项目结构](project.zh.md) |
| 显示进度和结果 | [项目快照](snapshot.zh.md) |
| 加 agent 能调的工具 | [工具](tools.zh.md) |
| 找出为什么某处失败了 | [调试](debugging.zh.md) |
