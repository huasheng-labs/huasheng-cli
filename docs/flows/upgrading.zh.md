# 升级工作流项目

[Flow 开发](../flows.md)　·　[English](upgrading.en.md)

先用 `hs version` 查看本机 hs 版本，再读工程 `flow.runtime.json` 中的 `sdkVersion` 和 `runtimeVersion`。需要调整代码时，按[迁移和回归指南](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/upgrading.md)核对改动。

## hs 命令

**交给 AI**：把这段发给已接入 hs 的编程助手：

```text
检查工程目录［工程路径］里的工作流要不要升级：
运行 hs flow upgrade --check，
告诉我项目锁定的 SDK、运行时版本、推荐版本和迁移说明，
标出要改代码的地方。
只检查，不要改项目。
我同意后，你先保存改动、停掉这个工程的所有 hs flow dev 会话，
再运行 hs flow upgrade；
成功后用 hs flow dev 给我预览地址，让我自己试用。
我试完后停掉本次 dev，再运行 hs flow pack 检查打包。
不要花积分或发布。
```

**自己动手**：更新 [hs](../install.md#更新) 不会改变工作流项目。在工程目录运行以下命令，对比项目锁定的 SDK 和运行时版本与本机 hs 推荐的版本：

```bash
hs flow upgrade --check
```

检查不会启动引擎，也不会改动项目文件。结果会说明项目是否需要更新，并标出可能需要改代码的变更。脚本可加 `--json` 读取结果。

如果决定更新，先保存手头的改动，停掉该项目的所有 `hs flow dev` 会话，再运行：

```bash
hs flow upgrade
```

hs 会在临时副本里安装依赖、做类型检查、构建并加载插件，全部通过后才更新项目文件。如果验证失败，按报错修正后重试。

运行 `hs flow dev`，在页面上测试工作流。创建项目和对话会消耗积分。停止会话后，运行 `hs flow pack` 检查打包结果。本地升级不会自动发布；准备好后再[发布工作流新版本](publishing.md)。
