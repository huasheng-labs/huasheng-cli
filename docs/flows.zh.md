# 用 hs 开发工作流

[English](flows.en.md) · **简体中文**

工作流是可复用的视频创作程序：它有自己的 agent、工具和编辑器集成，发布后在花生上供人使用。hs 负责在本地运行、打包、发布和升级工作流；工作流怎么设计和编写，见 huasheng-flows 仓库。

> **教程、SDK 规范、示例和组件都在 [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows)：**
>
> - [做第一个工作流](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/quickstart.md)：从模板开始，或[把开发需求交给编程助手](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/quickstart.md#把开发需求交给编程助手)
> - [开发教程](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.md)：项目结构、快照、工具、卡片、调试、发布和升级
> - [SDK 参考](https://github.com/huasheng-labs/huasheng-flows/blob/main/reference/README.md)：按 SDK 版本存放的规范和类型声明
> - 示例工作流：[从夯到拉排行榜](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/tier-list)、[资讯快报](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/news-brief)
> - 共用组件：[voice-picker](https://github.com/huasheng-labs/huasheng-flows/tree/main/packages/voice-picker)

## 需要什么

- hs，装好并登录（[安装](install.md)）
- 桌面版 Google Chrome。本地开发不支持其他浏览器。
- macOS 13 或更新版本，或 Windows x64 带 WSL 2。支持 Intel Mac，但完整的本地工作流开发尚未在 Intel 硬件上验证过。

首次启动会下载几百 MiB 的本地引擎，后续复用。源码留在你的工程目录；hs 自己的数据放在 `~/.hs` 下。

## 开发过程中的命令

| 步骤 | 命令 | 作用 |
|---|---|---|
| 创建 | `hs flow init <directory>` | 创建带配音的视频起始模板并安装依赖 |
| 试用 | `hs flow dev` | 在前台运行，打开花生开发页并打印会话 ID、网页地址和 shell 命令；开发时创建项目和对话会消耗积分 |
| 检查 | `hs flow shell <session-id>` | 进入运行中的开发会话，运行项目自己的检查；dev 运行的是冻结副本，改源码后要重启 dev |
| 打包 | `hs flow pack` | 停掉 dev 后构建并校验包，列出文件清单；打包不会发布 |
| 发布 | `hs flow publish` | 提交新版本送审，`--resume` 跟进审核，`--auto-release` 审核通过后直接公开；`hs flow release <id>` 公开审核通过的新版本。新版本机审通过后作者自己就能用它建项目（`hs make --flow <id> --new-version`）。见[发布](flows/publishing.md) |
| 升级 | `hs flow upgrade --check` | 对比项目锁定的 SDK、运行时版本与本机 hs 推荐的版本；去掉 `--check` 才会更新，见[升级工作流项目](flows/upgrading.md) |

全部选项见[命令参考](reference/cli.md#工作流)。发布、远程修改和删除工作流都是公开或不可撤销的操作，让编程助手执行前要另行同意。

## 每一步怎么做

下面每一步都给出可以发给编程助手的话和自己运行的命令。助手不确定时，可以运行 `hs docs read flows --lang zh` 读这一页。

### 创建并试用

**交给 AI**：在你想放工程的目录里，把这段发给已接入 hs 的编程助手：

```text
我想开发一个花生工作流：［它做什么视频、用户给什么输入、交回什么］。先运行 hs docs read flows --lang zh。用 hs flow init 建工程，再用 hs flow dev 在本地跑起来，把会话 ID 和网页地址给我。开发页里创建项目和对话会花积分，要试之前先问我。不要发布。
```

**自己动手**：

```bash
hs flow init my-flow
cd my-flow
hs flow dev
```

`hs flow dev` 在前台运行，打印会话 ID、网页地址和 shell 命令。改了源码要停掉 dev 再重开。

### 检查与打包

**交给 AI**：把这段发给编程助手：

```text
在工程目录［工程路径］里检查这个工作流：dev 还在跑就用 hs flow shell ［会话 ID］ 运行项目自己的检查；然后停掉 dev，运行 hs flow pack，把打包结果的文件清单和所有警告给我看。只打包，不要发布。
```

**自己动手**：

```bash
hs flow shell <session-id>
hs flow pack
```

### 发布

**交给 AI**：把这段发给编程助手：

```text
把工程目录［工程路径］里的工作流发布一个新版本、不自动公开：先运行 hs docs read flows/publishing --lang zh，用 hs flow publish 发布，不要加 --auto-release。告诉我工作流 ID、版本号和 stage。公开给所有人之前一定先问我。
```

**自己动手**：见[发布](flows/publishing.md)。

### 升级

**交给 AI**：把这段发给编程助手：

```text
在工程目录［工程路径］里运行 hs flow upgrade --check，告诉我项目锁定的 SDK、运行时版本和推荐版本，以及可能要改代码的变更。只检查，不要改项目；等我同意再升级。
```

**自己动手**：见[升级工作流项目](flows/upgrading.md)。
