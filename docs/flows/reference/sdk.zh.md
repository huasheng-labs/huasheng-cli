# 工作流 SDK 参考

[English](sdk.md) · **简体中文**

**已有工作流？先读项目自己的 SDK。** 在 `flow.runtime.json` 核对 `sdkVersion` 和 `runtimeVersion`。进入 `node_modules/huasheng-flow-sdk/`，阅读 `docs/`，按包清单的 `types` 字段找到类型入口。发布包的声明位于 `dist/index.d.ts`、`dist/project-snapshot.d.ts` 和 `dist/mt-project.d.ts`。更新 hs 不会改变工程。

## 新建工程的参考资料

[版本和校验值](sdk/source.json)记录本版 hs 选用的确切归档及其源码提交。[中文作者手册](sdk/DEVELOPMENT.md)（[English](sdk/DEVELOPMENT.en.md)）、[插件规范](sdk/PLUGIN-SPEC.md)、[快照规范](sdk/PROJECT-SNAPSHOT.md)和[类型声明](sdk/index.d.ts)取自这版 SDK，而不是正在开发的源码。只接 MCP 的客户端可用 `hs_help` 的 `topic:"sdk"` 阅读英文手册。

SDK 0.6.24 随包提供双语作者手册、中文插件规范和中文快照规范。本页另提供同版本的[英文插件规范](sdk/PLUGIN-SPEC.en.md)和[英文快照规范](sdk/PROJECT-SNAPSHOT.en.md)：译文后来补充，已核对锁定版本的原文，[译文记录](sdk/translations.json)与原归档清单分开。使用其他版本时，请在**该版本的文档**中查找 `PLUGIN-SPEC.en.md` 和 `PROJECT-SNAPSHOT.en.md`，不要拿较新版译文当作旧版契约。入门可读[快照指南](../snapshot.zh.md)和[工程指南](../project.zh.md)。

## 迁移说明

在工作流目录运行 `hs flow upgrade --check`，查看当前版本到目标版本之间的步骤。本页的 [0.6](sdk/MIGRATION-0.6.md)、[0.5](sdk/MIGRATION-0.5.md)、[0.4](sdk/MIGRATION-0.4.md) 迁移说明来自对应归档或归档记录的源码提交；SDK 0.6.24 的安装包不含迁移说明。配套英文译文见 [0.6](sdk/MIGRATION-0.6.en.md)、[0.5](sdk/MIGRATION-0.5.en.md) 和 [0.4](sdk/MIGRATION-0.4.en.md)。变更版本前请先读[工作流升级指南](../upgrading.zh.md)。
