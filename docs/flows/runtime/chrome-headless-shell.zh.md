# 独立运行浏览器

[English](chrome-headless-shell.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe chrome-headless-shell`

启动独立的无头浏览器，做一次性截图或读取渲染后的 DOM。

## 何时使用

需要隔离的浏览器或一次性网页快照时使用。依赖会话中现有页面状态时跳过。

- **执行位置** 沙箱内
- **导演入口** 使用沙箱命令 `chrome-headless-shell`。
- **检查命令** `chrome-headless-shell --version`
- **TypeScript SDK（仅限工作流插件代码）** `huasheng-flow-sdk/browser` · `launch`
- **输入** 本地页面地址、窗口尺寸和新的输出路径。--version 可检查安装版本。
- **输出** 截图文件或 DOM 文本。SDK 的 launch 创建独立浏览器实例。
- **费用** 每次启动都占用沙箱内存和计算资源。

命令设置超时，SDK 使用结束时关闭自己启动的实例。

## 示例

限时截取静态页面

```sh
timeout 20s chrome-headless-shell --window-size=1280,720 --screenshot="$PWD/title.png" "file://$PWD/cards/title/index.html"
```

仅用于工作流插件代码 · 读取本地页面标题并释放实例

```ts
import { launch } from 'huasheng-flow-sdk/browser'
import { pathToFileURL } from 'node:url'

export async function readTitle(file: string) {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(file).href, { timeout: 20_000 })
    return await page.title()
  } finally {
    await browser.close()
  }
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-chrome-headless-shell/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-chrome-headless-shell
description: "需要隔离的浏览器或一次性网页快照时使用。依赖会话中现有页面状态时跳过。"
---

使用沙箱命令 `chrome-headless-shell`。
用 `capabilities describe chrome-headless-shell --lang zh` 核对用法，旧版没有目录时查 `command -v chrome-headless-shell` 和 `chrome-headless-shell --version`。入口缺失或无权限时说明原因并停止。
先确认页面和输出路径，限定执行时间，检查输出是否完整。避免关闭会话共用的浏览器。
```
