# 升级工作流项目

[English](upgrading.md) · **简体中文**

把工作流项目迁到更新的 SDK 和运行时版本。每个项目保持锁定的版本，直到你升级它。升级 hs 本身或插件不会改工作流项目。

hs CLI 本身的升级见[安装](../install.zh.md)。

## 检查每个工程

在工作流工程目录里运行（只读，不启动引擎，不改任何文件）：

```bash
hs flow upgrade --check
hs flow upgrade --check --json     # 给脚本和 AI 客户端读
```

它会列出当前锁定、这版 hs 推荐的 SDK 与 Runtime、中间每一版改了什么、哪几版改了 SDK 接口
（标注 “code may need edits”）、当前锁定还能不能跑 dev，以及下一步命令。

JSON 字段：`current`、`target`、`up_to_date`、`breaking`（有步骤需要改代码）、
`steps[]`（`sdk_version`、`runtime_version`、`breaking`、`summary`，以及迁移说明 `migration.zh` / `migration.en`）、
`dev_supported`、`next_command`。

## 改代码（只有改了 SDK 接口的版本需要）

升级前先在源码里搜旧接口，按 [SDK 迁移说明](reference/sdk/MIGRATION-0.6.md)改好，
可以省掉一轮失败的升级。近几版需要注意：

| SDK | 改了什么 | 怎么改 |
| :--- | :--- | :--- |
| 0.6.10 | 删除 `ffmpeg()` 和 `htmlToVideo()`；模型不再有平台工具 `mcp__peanut_platform__ffmpeg` | 在工作流代码里运行镜像自带的 `ffmpeg` / `ffprobe` / `html-to-video` 命令（见下方示例）；如果给助手的操作说明引用了旧工具名，改成「在 Bash 里运行 ffmpeg」 |
| 0.6.9 | `onProgress` 参数改为 `ProgressReport`；不再导出 `GatewayProgress`、`META_TIMEOUT_MS`、`HUASHENG_MCP_SOCKET_ENV` | 用 `onProgress: (p) => reportProgress(ctx, p)`；工具超时改在 `.mcp.json` 的 server 上写 `timeout`（毫秒） |
| 0.6.8 | `imageGeneration` 的 `model` 改用网关模型名；自定义错误码必须 ≤ `-1000` | 换成 `doubao-seedream-5-0-260128` 等模型名；自己的错误码移到 `-1000` 以下 |
| 0.6.4 | `imageGeneration` / `videoGeneration` 新参数；`webSearch` 只搜网页；删除 `searchFootage` | 按迁移说明改参数；搜图用 `webImageSearch`；改用 `materialSearch` |

SDK 0.6.10 的替代写法（在插件进程里）：

```ts
// ffmpeg：使用沙箱自己的 CPU 和内存，可读写插件进程能访问的任何文件
const proc = Bun.spawn(['ffmpeg', '-y', '-i', 'in.mp4', 'out.webm'], { cwd: projectDir, stderr: 'pipe' })
if ((await proc.exited) !== 0) throw new Error(await new Response(proc.stderr).text())

// 录网页：stdout 是一个 JSON 对象，字段同原来 htmlToVideo 的返回值；失败时 ok 为 false、退出码非 0
const rec = Bun.spawn(['html-to-video', url, '--duration-ms', '8000', '--width', '1920', '--height', '1080'], { stdout: 'pipe' })
const result = JSON.parse(await new Response(rec.stdout).text())
if (!result.ok) throw new Error(result.error)
```

调用点很多时，可以写一个保留原函数签名的小模块，内部用这些命令实现，业务代码只改 import。
完整参数见 [SDK 规范](reference/sdk/PLUGIN-SPEC.md)。耗时的转码放到后台任务里做。

## 升级工程

```bash
git status                       # 先提交或暂存手头的改动；升级要比对文件
hs flow upgrade                  # 采用这版 hs 推荐的 SDK 与 Runtime
hs flow upgrade --to 0.6.9       # 或指定一个这版 hs 提供的 SDK 版本
```

先停掉这个工程的所有 `hs flow dev` 会话。升级过程：

1. 把工程复制到临时目录，在副本里更换 SDK 与 Runtime 锁定；
2. 在新 Runtime 里安装依赖，运行 `flow.pack.json` 里的 `build`，做类型检查，并加载插件；
3. 全部成功后才替换工程的 `package.json`、`bun.lock` 和 `flow.runtime.json`（必要时写出 `flow.pack.json`）。
   任何一步失败，工程保持原样。

构建或类型检查失败时，报错会写明缺了哪个导出或哪个类型不对，最后提示运行 `hs flow upgrade --check`。
按那一步的迁移说明改好代码后再运行 `hs flow upgrade`。升级期间工程文件被改动会以 `FLOW_BUSY` 停下，重新运行即可。
`hs flow upgrade` 不会降级。

## 验证并提交

```bash
hs flow dev                      # 用新 Runtime 开发，在页面上跑一次对话
hs flow pack                     # 检查打包
git add package.json bun.lock flow.runtime.json flow.pack.json && git commit
hs flow publish                  # 需要发布新版本时再运行
```

已经创建的云端项目继续使用创建时的工作流版本。发布新版本之后新建的项目才会用到它。

## 常见问题

| 现象 | 原因与做法 |
| :--- | :--- |
| `hs flow dev` 报 `FLOW_RUNTIME_UPGRADE_REQUIRED` | 工程的 Runtime 太旧。运行 `hs flow upgrade --check`，再 `hs flow upgrade` |
| `FLOW_SDK_INCOMPATIBLE` | `package.json` 或 `bun.lock` 与锁定不一致（手改过或合并冲突）。从版本控制恢复这些文件，或运行 `hs flow upgrade` |
| `--to` 报 `INVALID_INPUT` | 这版 hs 不提供那个 SDK 版本，报错里列出了可选版本。要更新的版本，先 `hs upgrade` |

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 理解项目布局 | [项目结构](project.zh.md) |
| 调试失败的升级 | [调试](debugging.zh.md) |
| 发布新版本 | [发布](publishing.zh.md) |
