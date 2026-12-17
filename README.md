![花生命令行 hs · 花生在秋天的树林里拍松鼠](.github/assets/studio.webp)

<div align="center">

用 **hs** 做视频，也能开发 **Flow**。

**[安装](#安装)** · [做视频](#做一条视频) · [开发 Flow](#开发一个-flow) · [命令](docs/reference/cli.md) · [EN](README.en.md)

</div>

手机上可以先看[企鹅送石头的定格短片](https://www.huasheng.cn/studio/52)。想直接做视频？[花生网页版](https://www.huasheng.cn)无需安装。

## 安装

用 **DeepSeek Harness**？按[花生插件指南](https://github.com/huasheng-labs/dsh-huasheng#安装)开始，插件自带 hs。

打开电脑上的 **Codex、Claude Code 或 Cursor**，把这段发给能在本机运行命令的助手。如果助手只能聊天，展开下方的「自己安装」。

```text
帮我安装花生命令行 hs。
如果没装，请用 GitHub 官方仓库
huasheng-labs/huasheng-cli
中适合本机的安装脚本。
用 hs --version 验证并告诉我版本。
先不登录、不建项目、不花积分。
```

<details>
<summary>自己安装 · 选择电脑系统或 npm</summary>

把对应的命令复制到电脑上的终端里执行，任选一种即可。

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

装好后，在终端里查版本。

```sh
hs --version
```

[查看完整安装指南](docs/install.md)

</details>

**看到 `hs` 和版本号就装好了。** 安装器提示登录时可以先跳过。下面的练习不用登录，也不花积分。

<details>
<summary>装好了，却提示找不到 hs？</summary>

如果你用的是官方安装脚本，可以直接从默认安装位置运行 hs。

**macOS / Linux**

```sh
~/.hs/bin/hs --version
```

**Windows**　重新打开 PowerShell 后运行。

```powershell
& "$HOME\.hs\bin\hs.exe" --version
```

看到版本号就说明安装成功。可以先用上面的完整路径替换后文的 `hs`，或按[安装指南](docs/install.md#安装)检查 PATH。已经打开的助手可能需要重启。

</details>

## 把企鹅换成松鼠

把这段发给刚才的助手，查查[企鹅样片](https://www.huasheng.cn/studio/52)用的工作流（Flow），再换个主角试写分镜。

```text
运行 hs flow show 52。
如果失败，告诉我原因并停下。
告诉我查到的工作流名称和材质，
再为这个故事写三个纸艺定格镜头。
松鼠藏好最后一颗松果，转身却发现
每棵树都长得一样。
别上传、建项目或花积分。
```

自己用终端时，运行下面的命令查看工作流介绍。

```sh
hs flow show 52
```

你会看到 **万物定格动画**，简介里提到纸艺、粘土和毛毡。分镜由助手试写，这一步还没有生成视频。

## 接下来，你想做什么？

- **[把这条短片做出来](#做一条视频)**　用现成的 Flow，或自己选镜头。
- **[把拍法做成自己的 Flow](#开发一个-flow)**　换个故事，保留每次开拍前的审稿规则。

<a name="做视频"></a>

## 做一条视频

准备好制作时，先[登录花生](docs/install.md#登录)。想让助手直接调用花生工具，还可以[接入助手](docs/connect.md)。

<details>
<summary>登录与连接检查 · 交给助手或自己运行</summary>

```text
运行 hs auth login，给我登录链接。
等我在浏览器确认后，用 hs account
查余额。按 hs docs read connect
的说明把花生接入当前客户端。
需要重开会话就告诉我。
不要建项目或花积分。
```

自己操作时，在终端运行这两条命令。登录由你本人在浏览器的 B 站授权页确认。

```sh
hs auth login
hs account
```

看到余额说明账号可用。接入助手后，另开一个对话[检查连接](docs/connect.md#检查连接)。

</details>

要沿用企鹅样片的拍法，选[使用已有 Flow](docs/videos/with-a-flow.md)。想自己挑镜头、先看报价，选[标准版分步制作](docs/videos/standard.md)。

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

下面以英文版《松鼠藏松果》为例。做中文版时，把文稿换成中文，去掉 `--locale en-US`。

标准版会自动确认方案。

```sh
hs make --script "A squirrel hides a pine cone" --locale en-US --out ./out.mp4
```

选用样片里的 Flow 52 时，没有统一的分镜报价。

```sh
hs make --flow 52 --script "A squirrel hides a pine cone" --locale en-US --out ./out.mp4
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
给完整文稿就保留原文和标点。
两种情况都等我看完分镜再配音。
用企鹅和松鼠各试写一期。
再用两句写好的文稿试一次。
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

**开发页创建项目和对话会扣积分。** 愿意试用时，在 Chrome 中打开本次预览地址，换题试一次，再检查原稿有没有被改写。

[调试](docs/flows/debugging.md) · [提交审核与公开](docs/flows/publishing.md) · [升级工程](docs/flows/upgrading.md) · [Flow 开发手册与完整示例](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.md)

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
