# 沙箱命令和 SDK 速查

[English](runtime.en.md) · **简体中文**

按任务选入口。点击任务名称查看输入、输出、费用、示例和可选的导演说明。离线阅读时，把右栏的 ID 加在 `flows/runtime/` 后面，例如 `hs docs read flows/runtime/html-to-video --lang zh`。

<!-- capabilities:start -->

| 任务 | 沙箱命令 | TypeScript SDK | 导演入口（若可用） | ID |
|---|---|---|---|---|
| [把网页录成视频](runtime/html-to-video.md) | `html-to-video` | `htmlToVideo`（插件和脚本） | `record_html_clips` | `html-to-video` |
| [检查媒体文件](runtime/ffprobe.md) | `ffprobe` | — | `ffprobe` | `ffprobe` |
| [裁剪和转码媒体](runtime/ffmpeg.md) | `ffmpeg` | — | `ffmpeg` | `ffmpeg` |
| [预览和调试网页](runtime/chrome-devtools.md) | `chrome-devtools` | — | `chrome-devtools` | `chrome-devtools` |
| [独立运行浏览器](runtime/chrome-headless-shell.md) | `chrome-headless-shell` | `launch`（仅插件） | `chrome-headless-shell` | `chrome-headless-shell` |
| [查询积分余额](runtime/point-balance.md) | — | `getPointBalance`（仅插件） | `get_point_balance` | `point-balance` |
| [检索视频素材](runtime/material-search.md) | — | `materialSearch`（仅插件） | `search_clip_videos` | `material-search` |
| [选择音色并合成配音](runtime/tts.md) | — | `listVoices`, `tts`（仅插件） | `synthesize_voices` | `tts` |
| [查询地理数据](runtime/geo.md) | `geo` | `geo`, `createGeo`（插件和脚本） | `geo` | `geo` |
| [制作地图分镜](runtime/atlas.md) | `atlas` | `atlas`（插件和脚本） | `atlas` | `atlas` |

<!-- capabilities:end -->

## 把哪些内容交给导演

先看工作流已有的步骤。阅读本页或导入 SDK 都不会自动给导演增加提示。新工程的 `AGENTS.md`、`CLAUDE.md` 和 `.claude/skills/` 供开发助手使用，默认不随包交付。

| 需求 | 作者怎么做 |
|---|---|
| 用不到 | 保持原样，无需声明或关闭这项能力。 |
| 固定执行 | 在插件代码里调用 SDK 或命令。需要导演主动调用的业务步骤才封装成 MCP 工具。 |
| 特定任务需要导演判断 | 改已有说明，或用 `capabilities guide <id>` 取草稿，放到 `skills/<name>/SKILL.md`。导演能看到名称和简述，具体步骤放在正文。 |
| 允许某个角色自由探索 | 确认它能用 Bash，只在对应的 `agents/<role>.md` 里加一句查找指引。主角色由 `settings.json` 指定。 |

最后一种情况可按栏目改写下面这句，其他角色无需添加。

> 现有步骤无法满足任务时，用 `capabilities search <关键词>` 查找，再用 `capabilities describe <id>` 核对用法和费用。需要编程时查 `capabilities examples <id> --scope script`。遇到未授权的付费操作就停下。

## 从数据到地图

在作者终端用 `hs docs read flows/runtime/geo --lang zh` 查[数据查询](runtime/geo.md)，用 `hs docs read flows/runtime/atlas --lang zh` 查[地图分镜](runtime/atlas.md)。先运行 `hs flow dev`，再用它打印的 `hs flow shell <session-id>` 进入该会话，查命令帮助或用本地文件构建地图。实际取数用导演 Bash 或插件处理函数，沿用会话身份。

1. **选数据**。`geo datasets --json` 找 ID，再用 `geo dataset "$ID" --json` 确认类型、字段、范围和快照版本。多次读取固定同一 `version`。
2. **备文件**。矢量用 `features`，关联表用 `rows`，展示连续值或分类格网用 `grid`。加 `--out` 导出完整结果，保留文件和回执。`pixels` 保存原生像元和掩膜供分析，`samples` 查询指定坐标。
3. **做分镜**。用 `atlas build --help` 查场景参数。默认口播模板先用 `get_project` 确认已配音，按 `seconds` 设置 `durationMs`（秒数乘 1000 并取整）和镜头时间，使用 1920×1080、30 fps。用 `mkdir site && atlas build scene.json --out site/index.html --json` 生成新页面。核对图层数量、有效格数、关联命中数和时长。
4. **按需录制**。默认口播模板将核对过的自包含页面放到 `clips/<clip_id>.html`，只向 `record_html_clips` 传 `clip_ids`。本地开发会上传整个 `clips/`。自定义流程可直接用 [htmlToVideo](runtime/html-to-video.md) 录制 `site/`，自行保存结果。核对费用和上传范围，每镜只选一个入口。

## 核对工程版本

这份速查随 hs 分发。工程的 `flow.runtime.json` 锁定本地开发的 `runtimeVersion` 和 `sdkVersion`。用已安装的 [SDK 类型](reference/sdk.md) 核对函数。云端制作环境由平台部署，可能与本地版本不同。发布前在目标会话核对命令和已开放的工具。

插件在业务处理函数里调用 SDK，导入模块时不要发起请求。导演优先使用已有业务步骤。需要在项目工作区写 TypeScript 时，只选标有“导演沙箱脚本”的示例。插件主入口和浏览器模块仍供插件代码使用。目录只提供用法，不能授予权限。

在工程目录运行 `hs flow dev`，用它打印的 `hs flow shell <session-id>` 进入同一次会话。支持 `capabilities` 的沙箱可以离线查本版目录，命令前面不用加 `hs`。下面几步只读取说明，不会发起录制。

```sh
capabilities search 网页录制
capabilities describe html-to-video
capabilities examples html-to-video --scope script
capabilities guide html-to-video
```

搜索默认显示前 5 项，`--json` 返回全部命中。用 `capabilities list` 浏览完整目录，`--lang zh` 或 `--lang en` 切换语言。旧版沙箱缺少目录命令时，可以直接用 `command -v html-to-video` 和 `html-to-video --help` 核对录制能力。找不到命令时先核对会话和版本，可用 `hs flow upgrade --check` 查看差异。命令存在不能证明远端权限或积分充足。开发页对话和实际制作可能消耗积分。

## 核对导演脚本入口

请在导演实际使用的 Bash 里单独验证。以[网页录制](runtime/html-to-video.md)为例，下面两条命令只查路径和类型，不会开始录制。

```sh
command -v html-to-video
bun --no-install -e 'console.log(typeof (await import("huasheng-flow-sdk/runtime")).htmlToVideo)'
```

看到命令路径和 `function` 后，可把详情页的脚本保存为项目工作区的 `record.ts`，与录制目录 `site/` 并列。本地开发会上传整个站点目录。录制按秒计费，核对已有结果、授权和预算后才执行 `bun --no-install ./record.ts`。插件使用工程安装的 SDK，脚本使用目标沙箱提供的模块，双方各自核实。脚本或命令执行结果不明时先查记录，不要换入口重录。

作者也可预写同一份脚本，放到 `skills/trend-clip/record.ts`，在任务正文中说明何时运行 `bun --no-install "$CLAUDE_PLUGIN_ROOT/skills/trend-clip/record.ts"`。核对 `hs flow pack` 的文件清单。任务目录只读，生成文件写到项目工作区。分别测试一条应触发的需求和一条应跳过的需求。

[导演如何按需使用沙箱能力](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/runtime.md) · [核对 SDK](reference/sdk.md) · [调试](debugging.md)
