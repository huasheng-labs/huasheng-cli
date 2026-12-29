# 裁剪和转码媒体

[English](ffmpeg.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe ffmpeg`

在沙箱里调整音视频的尺寸、时长或编码。

## 何时使用

已有素材确需裁剪、缩放或转码时使用。只查元数据或素材已达标时跳过。

- **执行位置** 沙箱内
- **导演入口** 使用沙箱命令 `ffmpeg`。
- **检查命令** `ffmpeg -help`
- **输入** 本地输入文件、目标规格和新的输出路径。
- **输出** 生成媒体文件，处理日志写到标准错误。用 ffprobe 检查输出。
- **费用** 占用沙箱计算和磁盘资源，长片可能需要更长的超时。

用 -n 防止覆盖已有结果。代码中用参数数组调用并传递取消信号。

## 示例

按比例缩放到 720 像素宽并保留原件

```sh
ffmpeg -n -i input.mp4 -vf scale=720:-2 resized.mp4
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-ffmpeg/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-ffmpeg
description: "已有素材确需裁剪、缩放或转码时使用。只查元数据或素材已达标时跳过。"
---

使用沙箱命令 `ffmpeg`。
用 `capabilities describe ffmpeg --lang zh` 核对用法，旧版没有目录时查 `command -v ffmpeg` 和 `ffmpeg -help`。入口缺失或无权限时说明原因并停止。
先检查源文件，按缺失的规格做一次转换，输出到新路径。验证轨道、时长和尺寸后再引用结果。
```
