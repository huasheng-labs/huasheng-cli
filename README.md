![花生命令行 hs · 花生在秋天的树林里拍松鼠](.github/assets/studio.webp)

<div align="center">

用 **hs** 做视频，也能开发 Flow。

[安装](#安装) · **[做视频](#做一条视频)** · **[开发 Flow](#开发一个-flow)** · [命令](docs/reference/cli.md) · [EN](README.en.md)

</div>

<a name="做视频"></a>

## 做一条视频

[企鹅送石头](https://www.huasheng.cn/studio/52)是一条定格短片。把下面这段话发给 [AI 助手](docs/connect.md)，或在终端里自己试试。

```text
松鼠藏好松果，转身却认不出那棵树。
帮我用花生写三个定格镜头。
比较标准版和现成的 Flow 52。
查不到就告诉我。
别上传、建项目或花积分。
```

想自己挑镜头、先看报价，选[标准版分步制作](docs/videos/standard.md)。想沿用样片的拍法，选[使用已有 Flow](docs/videos/with-a-flow.md)。

<details>
<summary>自己查找 Flow · 无需登录</summary>

```sh
hs flow ls --search "定格"
hs flow show 52 --json
```

</details>

用 Flow 制作时会按实际使用扣积分。标准版一键 `hs make` 会自动确认制作。[查看积分规则](docs/videos/credits.md)

<details>
<summary>开始制作 · 交给 Agent 或自己运行</summary>

[接好 Agent](docs/connect.md) 后，想先审稿再决定是否花积分，可以这样说。

```text
用花生标准版为这份稿子建一个项目。
先给我项目号、方案和可用报价。
等我同意再制作，完成后导出 MP4。
告诉我文件路径和核实的花费，不投稿。
```

自己操作时，想先看报价就按[分步教程](docs/videos/standard.md)进行。**下面两条命令只选一条，都会提交文稿并可能立即扣积分。**

标准版会自动确认方案。

```sh
hs make --script "松鼠藏松果" --out ./out.mp4
```

选用样片里的 Flow 52 时，没有统一的分镜报价。

```sh
hs make --flow 52 --script "松鼠藏松果" --out ./out.mp4
```

如果 Flow 提问，按提示回答，再用 `hs make --pid <项目号>` 继续。别重复创建项目。

</details>

改这一期，带上原项目号。拍下一期，沿用做法，另开项目。[编辑标准版](docs/videos/standard.md#编辑分镜) · [继续 Flow 对话](docs/videos/with-a-flow.md#对话循环) · [导出 MP4](docs/videos/export-and-publish.md)

<a name="做工作流"></a>

## 开发一个 Flow

如果每期都要先审稿再配音，就把这条规则写进 Flow。

[跟着第一课做](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.md) · [查 hs 开发命令](docs/flows.md)

```text
设计花生 Flow《动物小剧场》。
给题目就写三镜。
给定稿就保留原文和标点。
两种情况都等我看完分镜再配音。
用企鹅和松鼠各试写一期。
再试两句定稿。
只看草案，不建工程、不花积分。
```

确定要建工程后，先核对[系统要求](docs/flows.md#需要什么)。首次会下载本地引擎。在可写目录中让 Agent 开发，或自己运行下面的命令。

<details>
<summary>交给 Agent 开发和检查</summary>

```text
按刚才的规则开发花生 Flow。
先运行 hs docs read flows --lang zh。
用 hs flow init animal-stories 新建。
同名目录已存在就停下。
按工程锁定的 SDK 改模板。
用 hs flow dev 预览，把地址给我。
不用 --script，不代我操作或花积分。
等我试完，检查工程，停止本次预览。
运行 hs flow pack，报告路径、
检查结果和未验证项。不要发布。
```

</details>

<details>
<summary>自己从模板开始</summary>

```sh
hs flow init animal-stories
cd animal-stories
```

改好导演指令，登录后用 `hs flow dev` 预览。停止预览后用 `hs flow pack` 检查文件清单和警告。打包不会发布。

</details>

**开发页创建项目和对话会扣积分。** 愿意试用时，在 Chrome 中打开本次预览地址，换题试一次，再检查定稿有没有被改写。

[调试](docs/flows/debugging.md) · [提交审核与公开](docs/flows/publishing.md) · [升级工程](docs/flows/upgrading.md) · [Flow 开发手册与完整示例](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.md)

## 安装

[DeepSeek Harness 插件](https://github.com/huasheng-labs/dsh-huasheng#安装)自带 hs，无需另装。用 Codex、Claude Code 或 Cursor 时，把这段发给能在本机执行命令的 Agent。

```text
先检查本机有没有花生命令行 hs。
缺少时再安装。
按官方指南选择适合本机的方式。
https://github.com/huasheng-labs/huasheng-cli/blob/main/docs/install.md
用 hs docs read connect --lang zh
查接入方法，帮我接好当前客户端。
如需重开会话请告诉我。
用 hs auth login 给我登录地址。
等我确认后用 hs account 查余额。
不要创建项目或花积分。
```

登录由你本人在浏览器的 B 站授权页确认。接入后，请在新会话里[检查连接](docs/connect.md#检查连接)。

<details>
<summary>自己安装 · 按系统任选一种</summary>

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows PowerShell**

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

**Windows CMD**　装好后新开一个 CMD 窗口。

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

**[npm](https://www.npmjs.com/package/@huasheng-labs/hs)**

```sh
npm install -g @huasheng-labs/hs
```

登录后核对账号和积分余额。

```sh
hs auth login
hs account
```

</details>

<a name="文档"></a>

## 查文档与反馈

本机运行 `hs docs list --lang zh`。查视频制作看 [`videos/quickstart`](docs/videos/quickstart.md)，查工作流开发看 `flows`。例如 `hs docs read flows --lang zh`。

[功能总览](docs/overview.md) · [素材](docs/videos/materials.md) · [升级 hs](docs/upgrading.md) · [自动化](docs/reference/machine-interface.md) · [错误码](docs/reference/errors.md) · [安全](#安全边界) · [版本发布](https://github.com/huasheng-labs/huasheng-cli/releases) · [反馈](#反馈)

## 安全边界

- 同一用户目录下的 CLI 和 Agent 默认共用登录凭据。`hs` 不接收你的 B 站密码。别把密码、Cookie 或回调地址发到对话里。
- 花生会收到用于创作的文稿、配音录音和画面。只授权上传你选定的材料。换配音、把视频加入素材库也可能花积分。仅需文件时，告诉 Agent「导出后停下，不投稿」。
- hs 没有独立遥测通道或后台更新器。它每小时最多向 GitHub 和 npm 查询一次新版本，只发送 hs 版本号。可用 `HS_NO_UPDATE_CHECK=1` 关闭检查。

[登录、隐私与系统要求](docs/security.md) · [积分](docs/videos/credits.md)

## 许可证

本仓库里的文档、安装脚本和 AI 客户端插件配置以 [MIT 许可证](LICENSE)开放。`hs` 程序免费下载使用，源码不在本仓库公开。开发工作流用的教程、示例和组件在 [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows)，同样以 MIT 开放。

## 反馈

发现 bug 或有功能建议？[开个 issue](https://github.com/huasheng-labs/huasheng-cli/issues)。
