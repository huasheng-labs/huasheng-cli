# 检查媒体文件

[English](ffprobe.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe ffprobe`

读取时长、画面尺寸、编码和音视频轨道。

## 何时使用

导入或验收素材时，需要核对时长、分辨率或音轨才使用。已有可信结果时跳过。

- **执行位置** 沙箱内
- **导演入口** 使用沙箱命令 `ffprobe`。
- **检查命令** `ffprobe -help`
- **输入** 项目中的媒体文件和所需字段。
- **输出** 用 -of json 获取 format 和 streams。format.duration 通常是以秒为单位的字符串，也可能缺失。
- **费用** 在沙箱本地读取文件。

转为毫秒后再和分镜比较。字段缺失时保留未知状态。

## 示例

读取时长和各轨道的基本信息

```sh
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height -of json input.mp4
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-ffprobe/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-ffprobe
description: "导入或验收素材时，需要核对时长、分辨率或音轨才使用。已有可信结果时跳过。"
---

使用沙箱命令 `ffprobe`。
用 `capabilities describe ffprobe --lang zh` 核对用法，旧版没有目录时查 `command -v ffprobe` 和 `ffprobe -help`。入口缺失或无权限时说明原因并停止。
只读检查素材，比较目标画面尺寸、时长和音轨。只报告异常字段，未经允许不要转码。
```
