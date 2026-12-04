# 工作流 SDK 参考

[English](sdk.md) · **简体中文**

**已有工作流？先读项目自己的 SDK。** 在 `flow.runtime.json` 核对 `sdkVersion` 和 `runtimeVersion`。进入 `node_modules/huasheng-flow-sdk/`，阅读 `docs/`，按包清单的 `types` 字段找到类型入口。发布包的声明位于 `dist/index.d.ts`、`dist/project-snapshot.d.ts` 和 `dist/mt-project.d.ts`。更新 hs 不会改变工程。

请编程助手加一项能力时，让它先给你三样东西：工程安装的 SDK 版本、准备调用的接口声明、准备改的文件。比如要加配音，先让它说明音色从哪里取、音频时长从哪里读。助手写出的函数签名不是依据；要对照已安装版本的声明，改完再做类型检查。

## 新建工程的参考资料

[版本和校验值](sdk/source.json)记录本版 hs 选用的 SDK 归档。按任务选择参考资料：

| 任务 | 参考资料 |
|---|---|
| 开发和测试工作流 | [作者手册](sdk/DEVELOPMENT.md) · [English](sdk/DEVELOPMENT.en.md) |
| 实现插件工具和资源 | [插件规范](sdk/PLUGIN-SPEC.md) · [English](sdk/PLUGIN-SPEC.en.md) |
| 描述编辑器中的视频 | [快照规范](sdk/PROJECT-SNAPSHOT.md) · [English](sdk/PROJECT-SNAPSHOT.en.md) |
| 查 SDK 函数签名 | [类型声明](sdk/index.d.ts) |

英文插件规范和快照规范[译自锁定版本的中文原文](sdk/translations.json)。只接 MCP 的客户端可用 `hs_help` 的 `topic:"sdk"` 阅读英文手册。简明示例见[快照指南](../snapshot.zh.md)和[工程指南](../project.zh.md)。

要更新项目，在工程目录运行 `hs flow upgrade --check` 查看推荐的 SDK 和运行时版本。操作步骤见[升级工作流项目](../upgrading.zh.md)。
