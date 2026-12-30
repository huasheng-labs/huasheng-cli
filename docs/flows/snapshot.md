# 项目快照

[Flow 开发](../flows.md)　·　[English](snapshot.en.md)

编辑器通过 `getSnapshot()` 读取当前项目的时间线。这个方法只读，刷新页面不应重新触发配音或生成画面。

如果对话报告完成但编辑器没变，检查结果是否已写入项目、是否触发重读、返回的快照是否通过校验。字段定义见项目里的 `node_modules/huasheng-flow-sdk/docs/PROJECT-SNAPSHOT.md`。

[逐镜更新预览、设置字幕和文稿](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/snapshot.md) · [用 hs 开发工作流](../flows.md)
