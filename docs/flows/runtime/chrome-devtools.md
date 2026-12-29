# 预览和调试网页

[English](chrome-devtools.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe chrome-devtools`

在会话共用的浏览器中打开页面、查看控制台或截图。

## 何时使用

需要预览页面、定位渲染问题或查看控制台时使用。要录制成片时跳过。

- **执行位置** 沙箱内
- **导演入口** 使用沙箱命令 `chrome-devtools`。
- **检查命令** `chrome-devtools --help`
- **输入** 页面地址或本地文件的绝对地址。后续命令使用返回的页面 ID。
- **输出** 返回页面信息、控制台消息或指定路径的截图。
- **费用** 浏览器在当前沙箱运行，多次操作可复用同一页面。

用绝对路径保存截图。stop 会关闭共用浏览器，影响工作流的其他步骤。

## 示例

打开本地页面并查找页面 ID

```sh
chrome-devtools new_page "file://$PWD/cards/title/index.html"
chrome-devtools list_pages
```

将 2 换成实际页面 ID

```sh
chrome-devtools take_screenshot 2 --filePath "$PWD/title.png"
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-chrome-devtools/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-chrome-devtools
description: "需要预览页面、定位渲染问题或查看控制台时使用。要录制成片时跳过。"
---

使用沙箱命令 `chrome-devtools`。
用 `capabilities describe chrome-devtools --lang zh` 核对用法，旧版没有目录时查 `command -v chrome-devtools` 和 `chrome-devtools --help`。入口缺失或无权限时说明原因并停止。
检查页面列表并复用目标页。只截取必要画面，结合控制台说明问题。保留其他步骤打开的页面。
```
