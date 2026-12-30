# 最佳实践

[Flow 开发](../flows.md)　·　[English](best-practices.en.md)

批量制作前先估算用量、检查积分余额。用模拟数据分别验证余额不足与查询失败，两种情况下都应暂停派发，告诉用户原因。

每次完成一镜就保存结果。重试失败的一镜时，检查是否复用了其他已完成的镜头。

[设计工具、控制花费并保存进度](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/best-practices.md) · [用 hs 开发工作流](../flows.md)
