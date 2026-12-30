# 命令参考

[hs 总览](../overview.md)　·　[English](cli.en.md)

想直接在对话里操作？先[连接助手并做一次只读检查](../connect.md#检查连接)。在终端操作则可查阅下方命令。

所有 `hs` 命令都遵循同样的位置对象约定：**对象作为普通参数写在最前面**，然后才是选项。例如
`hs project show <pid>`、`hs clip edit 3 --text "..."`、`hs task wait <task>`。
运行一次 `hs use <pid>` 记住当前视频，之后的命令就可以不写 `--pid`；显式的 `--pid` 总是优先。
`hs make` 是例外：不带 `--pid` 时它会启动新视频。

标记为**花费**的命令可能花费积分、公开发布、永久删除或替换 hs。`hs help commands` 标记高风险命令；实际风险还取决于所用选项。只有 `hs plan confirm`、`hs fast on`、`hs material add`、`hs video generate` 和 `hs style voice <id>` 支持用 `--estimate` 仅查价、不执行。实际花费可查 `hs account bill`。

## 离线阅读指南

`hs docs`（或 `hs docs list`）列出当前版本自带的公开指南。复制主题 ID 即可阅读，例如 `hs docs read videos/quickstart --lang zh`，也可简写为 `hs docs videos/quickstart --lang zh`。`--lang` 可选 `zh`（简体中文）或 `en`（英语，默认）。加 `--json` 时，列表返回 `topics` 数组，阅读结果的 `markdown` 字段为全文。无需登录或联网。

**交给 AI**：想让助手先读文档再动手，把这段发给它：

```text
先运行 hs docs list --lang zh 看有哪些指南，
再用 hs docs read ［主题 ID］ --lang zh
读和我要做的事相关的那一篇，按里面的步骤做。
花积分、投稿、公开工作流或永久删除之前先问我。
```

在 MCP 客户端中读取 `hs://docs` 可获取双语目录，再读取其中的主题 URI，例如 `hs://docs/zh/videos/quickstart`。

下方命令分为六组，包含供应用使用的卡片托管；`hs help` 展示其中五组通用命令。

## 制作视频

| 命令 | 作用 | |
| :--- | :--- | :--- |
| `hs make --script <text\|@file> [--out <file>]` | 文案或录音输入，成片输出 | **花费** |
| `hs make --audio <file\|url> [--out <file>]` | 你自己的配音录音作为文案 | **花费** |
| `hs make --pid <pid> [--mode auto\|clip\|mg]` | 恢复或完成一个已创建的视频 | **花费** |
| `hs project create --script <text\|@file>` | 启动一个视频并打印其 `pid` | |
| `hs project create --audio <file\|url> [--transcript <text\|@file>]` | 音频模式：你的配音代替文案 | |
| `hs project ls [--limit 20]` | 你最近的视频 | |
| `hs project show <pid> [--timeline]` | 状态、设置和接下来可以做什么 | |
| `hs project rm <pid>` | 永久删除一个视频 | **花费** |
| `hs use <pid>` / `hs use` / `hs use --clear` | 记住、显示或清除当前视频 | |
| `hs wait [--deadline <seconds>]` | 等待问题、分镜表、完成或失败 | |
| `hs chat answer <answer\|@file>` | 回答它正在等待的问题 | |
| `hs chat send [--clip <#>] [--attach <id\|file\|url>] <message\|@file>` | 发出指示，可选择针对某个具体分镜 | |
| `hs chat history [--limit 20]` | 至今为止说了什么 | |
| `hs chat watch [--live] [--deadline <seconds>]` | 跟进工作进度；`--json` 流式输出 NDJSON，每行一个事件 | |
| `hs chat retry` | 重新排队一个等待超时的视频 | |
| `hs chat queue [<item> --text … \| --remove \| --steer]` | 工作流视频：列出工作流忙时排队的消息；改写、撤回或调度一条 | |
| `hs task ls` | 该视频还在进行的工作 | |
| `hs task wait <task> [--deadline <seconds>]` | 只读：等待单个任务 | |
| `hs task stop <task>` / `hs task stop --all` | 停止一个任务，或停止全部工作流后台任务 | |
| `hs task background flow:<task_id>` | 工作流视频：让回复继续进行，同时任务在后台跑 | |
| `hs export [--out <file>] [--deadline <seconds>]` | 等待渲染并下载 | |
| `hs export --no-wait [--out <file>]` | 提交导出并立即返回任务 | |
| `hs export --task <task_id> [--out <file>]` | 恢复等待一个已启动的导出 | |
| `hs publish [--title …] [--tag …] [--cover …]` | 准备提交并显示上传页 | |
| `hs publish --submit [--title …]` | 发布到 Bilibili——这是公开的且无法撤销 | **花费** |
| `hs fast` | 显示队列位置与优先处理的价格 | |
| `hs fast on [--estimate]` | 切换到优先处理 | **花费** |
| `hs fast off` | 切换回标准处理 | |

`hs project create --fast` 可能花费积分。标准视频用 `--material` 传入新文件或 URL 时，加入素材库可能产生费用；工作流视频则将它们作为消息附件。`hs chat send --attach <file|url> <message>` 按高风险操作处理，因为标准视频会把附件加入素材库；传已有素材 ID 不产生这笔费用。`hs chat answer --video-generation @generation.json` 会提交付费生成任务。

用 `hs task ls` 查看正在导出的任务，用 `hs task wait export:<task_id>` 等待指定导出。已有 CLI 脚本仍可使用兼容子命令 `export status`，传入 `--pid <pid> --task <task_id>` 查一次已提交的导出，不会等待或下载。

命令打印的任务句柄：`export:<task_id>`、`video:<run_id>`、`run:<run_id>`、`op:<id>`、
`flow:<task_id>`。将句柄原样传给 `hs task wait <task>` 或 `hs task stop <task>`。

## 标准版编辑器

这些命令只对标准版视频有效。工作流视频会以 `STANDARD_PROJECT_ONLY` 拒绝它们。

| 命令 | 作用 | |
| :--- | :--- | :--- |
| `hs plan show` | 分镜表，或还没有分镜表时的文字方案 | |
| `hs plan confirm [--estimate]` | 批准分镜表。`--estimate` 显示价格但不批准 | **花费** |
| `hs clip ls` | 全部分镜：时长、素材、配音首行 | |
| `hs clip show <clip>` | 单个分镜的完整内容 | |
| `hs clip edit <clip> --text "…"` | 改写配音 | |
| `hs clip edit <clip> --say "word=reading"` | 设定配音员如何读某个字词 | |
| `hs clip add <text> [--after <clip>\|--before <clip>]` | 插入新分镜 | |
| `hs clip rm <clip>` | 移除一个分镜 | |
| `hs clip split <clip> --at <line>` | 在配音某行之后切分 | |
| `hs clip merge <clip> --into <clip>` | 合并两个相邻分镜 | |
| `hs clip retry <clip>` | 重建一个失败的分镜 | |
| `hs clip dub <clip> [--text "…"]` | 重新录制单个分镜的声音 | |
| `hs clip candidates <clip> [--captions]` | 该分镜的其他素材选项 | |
| `hs clip pick <clip> --candidate <#\|uuid>` | 使用候选之一 | |
| `hs clip pick <clip> --file <mp4\|jpg\|url> [--start <s>]` | 为该分镜使用你自己的素材 | |
| `hs clip srt [--out <file>]` | 以 SRT 格式导出字幕 | |
| `hs mg ls` / `hs mg show <animation>` | 列出或显示动效 | |
| `hs mg hide <animation>` / `hs mg rm <animation>` | 隐藏或永久删除动效 | **花费**（`rm`）|
| `hs mg add --clip <#> ["description"]` | 请花生添加一个（需后接 `hs wait`）| |
| `hs mg edit <animation> "what to change"` | 请花生修改一个（需后接 `hs wait`）| |
| `hs style [<setting> [<value>]]` | 读取或修改外观和声音 | |
| `hs style voice <id> [--estimate]` | 更换配音员；重新录制整个视频 | **花费** |
| `hs history ls` | 编辑历史与检查点 | |
| `hs history show <version>` | 查看检查点但不移动到那里 | |
| `hs history undo` / `hs history redo` | 后退或前进一步编辑 | |
| `hs history goto <version>` | 跳到你某条指令之后的状态 | |
| `hs video models` | AI 视频模型及其价格 | |
| `hs video generate --clip <#> --spec <json\|@file> [--estimate]` | 为分镜生成 AI 视频 | **花费** |

## 账户

| 命令 | 作用 | |
| :--- | :--- | :--- |
| `hs auth login` | 在浏览器中用 Bilibili 账号登录 | |
| `hs auth login --no-browser [--port <n>]` | 交互式登录：在其他设备的浏览器打开打印的地址，登录后把重定向地址粘贴回来 | |
| `hs auth status` | 检查保存的会话是否仍然有效 | |
| `hs auth refresh` | 续期会话而无需重新登录 | |
| `hs auth logout` | 清除保存的凭据 | |
| `hs account [--locale <locale>]` | 积分余额、会员资格、以及本站点对新视频的支持 | |
| `hs account bill [--pid <pid>] [--limit 20]` | 最近账单，加 --pid 查看项目实扣和 Geo 用量 | |
| `hs account bill --run latest` | 查看该轮工具扣款和 Geo 用量，可将 latest 换为具体轮次号 | |
| `hs material ls [--folder <id>] [--limit 20]` | 你的素材库 | |
| `hs material add <file\|url\|id> [--name …]` | 向库中添加素材 | **花费** |
| `hs material add <file\|url\|id> --estimate` | 不添加、只查看添加成本 | |
| `hs material rm <id>` | 永久删除素材 | **花费** |
| `hs material mkdir <name>` | 创建文件夹 | |
| `hs material mv <id> --to <folder>` | 将素材移到文件夹 | |
| `hs material rename <folder> <name>` | 重命名文件夹 | |
| `hs material rmdir <folder>` | 移除空文件夹；从不删除素材 | |
| `hs pref ls` / `hs pref show <id>` | 样式偏好 | |
| `hs pref add "name" "text"` / `hs pref edit <id>` | 保存或修改偏好 | |
| `hs pref rm <id>` | 永久删除偏好 | **花费** |
| `hs voice ls [--search <text>]` | 配音员列表 | |

## 工作流

| 命令 | 作用 | |
| :--- | :--- | :--- |
| `hs flow ls [--search <text>]` | 浏览已发布的工作流 | |
| `hs flow show <id>` | 单个工作流的公开详情；你自己的工作流另外显示最新版本的状态和没通过的理由 | |
| `hs flow init [<directory>]` | 启动新的工作流项目 | |
| `hs flow dev [--dir <flow-dir>]` | 在本地针对花生网站运行工作流 | |
| `hs flow resources` | 查会话 CPU、内存和 OOM 记录。从 hs 0.7.9 起支持 macOS，从 hs 0.7.10 起支持 Windows x64 托管 WSL 2 和[已配置本机 Docker 的 Linux](../flows.md)。无法读取的指标显示为 `n/a` | |
| `hs flow configure --cpus <n> --memory-gib <n>` / `hs flow configure --reset` | macOS 主引擎设定规格或恢复自动选择（hs 0.7.9 起）。从 hs 0.7.10 起，在 Windows 和 Linux 上为新 dev 的每个容器设置或清除上限。运行 `hs flow resources --json` 核对 `scope` 和 `mode` | |
| `hs flow shell <session-id>` | 在运行中的开发会话里打开 shell | |
| `hs flow pack [--dir <flow-dir>]` | 构建并校验包 | |
| `hs flow upgrade [--dir <flow-dir>] [--check]` | 更新项目的 SDK 和运行时；`--check` 只预览，不改文件 | |
| `hs flow publish [--dir <flow-dir>] [--cover …] [--auto-release]` | 发布新版本供审核。机审通过后进人工审核，你已经能用它建项目；默认审核通过后待公开，带 `--auto-release` 审核通过后直接公开。新版本还没公开时再发布，原来的新版本被取代、不再审核 | **花费** |
| `hs flow publish --resume` | 核对已保存的提交或跟进审核，不重新打包、上传或提交新版本。MCP 仍将其归为 `hs_commit` | **花费**（按发布命令分类） |
| `hs flow release <id>` | 把新版本（最新提交、已审核通过待公开的那一个）设为公开版本，网站上所有人从此能用它建项目；不选版本，不会公开更早的版本 | **花费** |
| `hs flow ls --mine [--state active\|deleted\|all]` | 你自己的工作流，包括未发布和已删除的 | |
| `hs flow edit <id> --summary <text> [--auto-release]` | 修改工作流的展示详情（也可用 `--name`、`--cover`、`--description`、`--field`）：提交一个只改展示内容的新版本（工作流包不重新上传，沿用之前某个版本的，结果里写明是哪一版），还没公开的上一个版本会被它替换；人工审核通过后用 `hs flow release <id>` 公开，带 `--auto-release` 则通过后直接公开 | **花费** |
| `hs flow rm <id>` | 删除工作流；已做好的视频不受影响，误删请联系花生恢复 | **花费** |
| `hs flow specs` / `hs flow fields` | 运行时规格与展示字段 | |

## 卡片托管

供自行渲染工作流卡片的应用使用。大多数人不需要。

| 命令 | 做什么 | |
|---|---|---|
| `hs host views` | 工作流打开的卡片及其数据 | |
| `hs host rpc --view <view_id> --body <json>` | 读取卡片的模板和工具清单 | |
| `hs host call --view <view_id> --name <tool>` | 用户点击时运行卡片的工具 | **花费** |

## 本机

| 命令 | 作用 | |
| :--- | :--- | :--- |
| `hs upgrade` | 将 hs 升级到最新版本 | **花费** |
| `hs upgrade --check` | 只报告已安装和可用版本 | |
| `hs version` | 打印 hs 版本 | |
| `hs mcp serve` | 作为 MCP 服务运行，让 AI 客户端使用花生 | |
| `hs help [<command>\|<guide>]` | 内置参考手册 | |

MCP 服务设置见[连接 AI 客户端](../connect.md)，`--json`、退出码和任务自动化见
[机器接口](machine-interface.md)。
