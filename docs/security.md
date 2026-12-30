# 登录、隐私与系统要求

[hs 总览](overview.md)　·　[English](security.en.md)

本页说明 `hs` 如何登录、在本地保存什么以及会连接哪些服务。安装与使用入口见
[主 README](../README.md)。

## 登录与本地文件

`hs auth login` 会打开 B 站授权页。密码、短信和风控验证码都只在网页中处理,`hs` 不接触密码。
授权完成后浏览器回到本机 `127.0.0.1` 回调端口。没有浏览器的机器上用 `hs auth login --no-browser`:
在别的设备上授权，再把回调地址粘到等待登录的终端，不要粘到对话里。如果[已连接助手](connect.md#检查连接)，自行在浏览器打开它提供的登录链接并授权，不要把密码、cookie 或凭据文件发给助手。

| 文件 | 内容 | 说明 |
| :--- | :--- | :--- |
| `~/.hs/credentials.json` | 登录凭据(权限 `0600`) | 使用同一凭据路径的 CLI 与 MCP 客户端共用;`hs auth logout` 会删除 |
| `~/.hs/device.json` | 登录、续期、退登时上报的设备标识(权限 `0600`) | 保存下来,容器重建后标识不变 |
| `~/.hs/state.json` | 当前 pid、`hs make` 续跑参数 | 不含凭据;退出登录不会删除 |
| `~/.hs/state.json.workflow.sqlite` | 各项目的恢复记录(`hs make` 与回答:哪次提交待确认/已收下、修复次数) | 不含凭据;用来在重启后避免重复提交 |
| `~/.hs/state.json.requests.sqlite` | 请求诊断:方法、路径、pid、run id、状态码与错误码、耗时 | 从不记录请求正文、cookie 与请求头;只保留最近 10 万条;`HS_DIAGNOSTICS=0` 关闭。只留在本机 |

CI 或容器中可以用 `HS_CREDENTIALS_FILE` / `HS_STATE_FILE` 更改位置。

## 网络与可观测信息

`hs` 使用花生服务制作视频，通过 B 站接口登录和投稿，没有独立遥测通道。版本检查的网络请求如下：
每小时至多一次,跑命令、或 AI 客户端运行 `hs mcp serve` 期间,它向 GitHub(`api.github.com`、`github.com`)
和 npm registry(`registry.npmjs.org`、`registry.npmmirror.com`)取最新版本号(`User-Agent` 里只带 hs 自己的版本),
有新版本就提示一句。版本检查本身不安装更新。macOS / Linux 独立安装的 `hs upgrade` 会在替换程序前校验 SHA256，选择 GitHub release 上**安装包与 `SHA256SUMS` 都已就位**的最高版本。其他[安装方式](install.md#更新)由包管理器更新，或提示你运行安装命令。
校验和只防下载损坏或不完整:`SHA256SUMS` 与安装包同源 —— `HS_BASE_URL` 指向镜像时两者都由镜像提供,
镜像被篡改就能给出互相匹配的包和校验和。release 目前没有签名,`HS_BASE_URL` 只指向你信得过的镜像。
`HS_NO_UPDATE_CHECK=1` 关掉这个检查。正常请求的 `User-Agent` 会包含版本、CLI 或 MCP、平台和命令名,例如:

```text
hs/<版本号> (cli; darwin-arm64; project create)
hs/<版本号> (mcp; darwin-arm64; project create)
```

其中不包含文稿、标题、pid、文件名或素材内容。让助手上传前，先确认哪些文稿、口播录音或素材可以发给花生。导出 MP4 不等于同意向 B 站投稿。[公开投稿视频](videos/export-and-publish.md)、[发布工作流](flows/publishing.md)、花积分或删除项目，都要另行取得同意，不能指望客户端一定会弹窗。

## 退出登录

**交给 AI**：把这段发给已接入 hs 的助手：

```text
我要退出花生命令行 hs 的登录。
先运行 hs auth status 告诉我当前登录的账号，
等我确认后再运行 hs auth logout。
退出后命令行和所有接入的 AI 客户端都要重新登录，我知道这一点。
```

**自己动手**：

```bash
hs auth status
hs auth logout
```

`hs auth logout` 删除本机凭据，并尝试撤销会话。使用同一凭据路径的 CLI 与 MCP 客户端都会退出。凭据若已泄漏，还应到 B 站账号安全页保护账号。

## 系统要求

- macOS 11 及以上(Apple Silicon / Intel)
- Linux glibc 2.31 及以上
- Windows 10 及以上,x64;Windows on ARM 通过 x64 模拟层运行
