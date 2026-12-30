![花生命令行 hs · 花生在秋天的树林里拍松鼠](.github/assets/studio.webp)

<div align="center">

**用 hs 做视频，开发自己的 Flow。**

[安装](#安装)　[做视频](#做一条视频)　[开发 Flow](#开发一个-flow)　[English](README.en.md)

</div>

**hs** 是 AI 视频创作工具[花生](https://www.huasheng.cn)的命令行客户端。你可以用它把文稿做成视频、导出 MP4，也可以把一个系列的拍法写成能反复使用的工作流 **Flow**。在终端里直接运行 hs，或[接入编程助手](docs/connect.md)后用对话操作。只想在线做视频，可以直接[打开网页版](https://www.huasheng.cn)。

## 安装

在要用 hs 的电脑上打开终端。已经有 [npm](https://www.npmjs.com/package/@huasheng-labs/hs) 的话，运行这一条命令。

```sh
npm i -g @huasheng-labs/hs
```

<details>
<summary>其他安装方式 · macOS、Linux、Windows</summary>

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

</details>

装好后新开一个终端，运行下面的命令。安装器提示登录时可以先跳过。

```sh
hs --version
```

看到版本号就可以试下一步了。遇到问题先看[安装指南](docs/install.md)。如果使用 DeepSeek Harness，装好 hs 后再[添加花生插件](https://github.com/huasheng-labs/dsh-huasheng#安装)。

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

先看一眼[企鹅送石头的定格短片](https://www.huasheng.cn/studio/52)。链接末尾的 52 是这套工作流的编号。在终端里查查它能做什么。**这一步无需登录，不花积分。**

```sh
hs flow show 52
```

你会看到 **万物定格动画**，简介里提到纸艺、粘土和毛毡。刚才这条命令只查了工作流介绍，还没有生成视频。

<details>
<summary>试试用同一种拍法，和编程助手一起写分镜</summary>

把下面这段发给能在这台电脑上运行命令的助手。它会在对话里写出三个镜头。

```text
先运行 hs flow show 52 查看介绍。
如果失败，告诉我原因并停下。
用其中的纸艺定格风格，试写三个镜头。
松鼠要藏松果，
偏偏每棵树都长得一样。
只在这里写文字，不建项目、不花积分。
```

</details>

## 接下来，你想做什么？

- **[把这条短片做出来](#做一条视频)**　用现成的 Flow，或自己选镜头。
- **[把拍法做成自己的 Flow](#开发一个-flow)**　换个故事，保留每次开拍前的审稿规则。

<a name="做视频"></a>

## 做一条视频

先运行第一条命令，在浏览器里[登录并授权](docs/install.md#登录)。完成后再运行第二条，核对账号和积分余额。

```sh
hs auth login
hs account
```

习惯用对话操作？按[接入助手指南](docs/connect.md)连接花生，确认助手能查到你的账号。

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
用花生标准版为这句旁白建一个项目。
“松鼠想藏松果，树却都长得一样。”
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

如果做一个科普系列，每期都要用三个镜头讲清一个问题，等你确认分镜再配音，这些规则就可以写进 Flow。[从头做一个科普栏目](https://github.com/huasheng-labs/huasheng-flows)会带你从写规则一直做到试用。

先看[开发环境要求](docs/flows.md#需要什么)。第一次开发，在空文件夹里运行下面两行。首次运行会下载本地引擎。

```sh
hs flow init science-video
cd science-video
```

已有这个工程，直接从[修改导演指令](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.md#修改导演指令)继续。改好后运行 `hs flow dev`，在 Chrome 里试用。**在开发页创建项目和对话会消耗积分。** 用 Ctrl-C 停止预览，运行 `hs flow pack` 检查工程并在本地打包。打包不会发布。

[调试](docs/flows/debugging.md) · [提交审核与公开](docs/flows/publishing.md) · [升级工程](docs/flows/upgrading.md) · [Flow 开发手册与完整示例](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.md)

<a name="文档"></a>

## 查文档与反馈

用 `hs docs list --lang zh` 看本机目录，用 `hs docs read flows --lang zh` 打开工作流指南。

- **创作**　[第一条视频](docs/videos/quickstart.md) · [素材](docs/videos/materials.md) · [开发 Flow](docs/flows.md)
- **查阅**　[功能总览](docs/overview.md) · [命令](docs/reference/cli.md) · [自动化](docs/reference/machine-interface.md) · [错误码](docs/reference/errors.md)
- **支持**　[升级 hs](docs/upgrading.md) · [版本发布](https://github.com/huasheng-labs/huasheng-cli/releases) · [安全](#安全边界) · [反馈](#反馈)

## 安全边界

- 同一用户目录下的 CLI 和 Agent 默认共用登录凭据。`hs` 不接收你的 B 站密码。别把密码、Cookie 或回调地址发到对话里。
- 花生会收到用于创作的文稿、配音录音和画面。只授权上传你选定的材料。换配音、把视频加入素材库也可能花积分。仅需文件时，告诉 Agent「导出后停下，不投稿」。
- hs 没有独立遥测通道或后台更新器。它每小时最多向 GitHub 和 npm 查询一次新版本，只发送 hs 版本号。可用 `HS_NO_UPDATE_CHECK=1` 关闭检查。

[登录、隐私与系统要求](docs/security.md) · [积分](docs/videos/credits.md)

## 许可证

本仓库里的文档、安装脚本和 AI 客户端插件配置以 [MIT 许可证](LICENSE)开放。`hs` 程序免费下载使用，源码不在本仓库公开。开发工作流用的教程、示例和组件在 [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows)，同样以 MIT 开放。

## 反馈

发现 bug 或有功能建议？[开个 issue](https://github.com/huasheng-labs/huasheng-cli/issues)。
