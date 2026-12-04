# 你自己的素材

[English](materials.md) · **简体中文**

把自己的视频和图片加进素材库，之后就能提供给任何一个标准版视频。花生会读取素材里有什么，以便从中挑选画面。

## 只换这一个镜头，还是留给以后选用？

> 「我的航拍视频第 4 秒出现桥，把这段用在标准版视频的第 3 个镜头。可以为这个镜头上传这个文件，但不要导入整次拍摄的文件夹，也不要花积分分析。」

让助手按起点换上画面，再连着前后镜头看一遍。如果开头还在摇镜头，可以把起点再往后移一秒，不用先入素材库。如果要做系列视频，希望花生以后能从许多文件里**自动挑镜头**，可以改问：「列出准备入库的文件和分析报价，等我同意这份清单和价格再加。」入库后先看哪些素材 ID 已就绪，再提供给新项目。发给工作流又是另一条路：同意的是发送指定附件，不是导入素材库。

## 你的素材库

```bash
hs material ls
hs material ls --folder 862
hs material ls --status ready
```

`--folder <id>` 只列一个文件夹。`--status ready|analysing|uploaded|failed` 按状态过滤。`--sort created`（默认）或 `--sort updated` 按新到旧排序；`--oldest` 反过来。只有读取完成的素材才能用进视频，`hs material ls` 会显示它什么时候就绪。

## 添加素材

```bash
hs material add ./clips/*.mp4 --estimate
hs material add ./aerial.mp4 --folder 862
hs material add https://example.com/a.mp4 --name "aerial shot"
```

`hs material add` 接受本机文件、公开地址（无需登录即可下载），或 `hs material ls --uploads` 里的 id。`--name` 设置名称，不填就用文件名。`--folder <id>` 放进一个文件夹。

添加视频要花积分：花生读取它，按秒计费。图片免费读取。`--estimate` 给同样的文件报价，什么都不添加。hs 边添加边打印每个文件花了多少，`hs material ls` 也会显示每个的花费。上传中断时什么都不会添加，也不扣费；再跑一次同样的命令即可。

```bash
hs material add ./aerial.mp4 --with-caption @aerial.caption.json
```

`--with-caption` 导入一个文件，并附上你自己对画面内容的描述。花生直接保存这段描述，不再读取文件，所以没有分析费。`hs account` 会告诉你当前站点是否支持；`hs help material` 列出必填的键。

## 用文件夹整理

```bash
hs material mkdir "travel footage"
hs material mv 16966 --to 862
hs material rename 862 "drone shots"
hs material rmdir 862
hs material rm 16966
```

文件夹只有一层。`--to 0` 把素材移回顶层。`rmdir` 只删除空文件夹，从不删素材。`hs material rm` 会永久删除素材。请助手列出确切的素材 ID，等你同意再删；`mv` 和 `rm` 一次最多 200 个 id。

## 上传文件与素材库

```bash
hs material ls --uploads
```

`--uploads` 是另一组文件：你在编辑视频时发送的文件。花生从没读取过它们，所以不会替你选用。对其中一个 id 运行 `hs material add <id>`，就会把它读进素材库。

## 格式和限制

| 类型 | 格式 | 限制 |
|---|---|---|
| 视频 | mp4、mov、mkv、webm | 最大 5 GB，至少 3 秒，最长 2 小时 |
| 图片 | png、jpg、jpeg | 最大 10 MB |

工作流（Flow）视频收文件的方式不同：文件随消息上传，每个最大 2 GB，不进素材库，也不收附件分析费；工作流本身运行仍可能花积分。见[用工作流做视频](with-a-flow.zh.md)。

## 给一个分镜用你的素材

```bash
hs clip candidates 3
hs clip pick 3 --candidate 2
hs clip pick 3 --file ./aerial.mp4 --start 4
```

创建视频时用 `--material` 或 `--folder` 提供的素材，花生不一定会用。要把某段素材固定到标准版视频的某个分镜，用 `hs clip pick`。`--candidate` 选 `hs clip candidates` 列出的某个选项；`--file` 用你自己的 mp4、mov、jpg 或 png，也可以是公开地址或素材 id。用自己的文件替换是免费的；`--start` 设置从文件的哪一秒开始。

## 接下来读什么

| 你想做的事 | 去哪读 |
|---|---|
| 一步步做标准版视频 | [标准版视频](standard.zh.md) |
| 给工作流视频发文件 | [用工作流做视频](with-a-flow.zh.md) |
| 下载或发布成片 | [导出与发布](export-and-publish.zh.md) |
| 知道什么花积分 | [积分](credits.zh.md) |
