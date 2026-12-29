# 选择音色并合成配音

[English](tts.en.md) · **简体中文**

[全部沙箱能力](../runtime.md) · `capabilities describe tts`

从已确认的文稿生成配音，可同时请求字幕。

## 何时使用

文稿和音色已确定，需要新配音时使用。只试听音色或已有可用配音时跳过合成。

- **执行位置** 花生平台
- **导演入口** 优先用工作流步骤 `synthesize_voices`，同一操作只执行一次。缺少该步骤时使用会话已开放的工具 `list_voices`、`tts`。
- **TypeScript SDK（仅限工作流插件代码）** `huasheng-flow-sdk` · `listVoices`, `tts`
- **输入** 文本及 listVoices 返回的 voice_type 和所选引擎的 voice_id。
- **输出** audio_url 是签名音频地址，保留完整参数。duration_ms 和 srt 可能缺失。
- **费用** tts 每次按字数扣积分，音色试听用现成的 preview_url。

不要逐个合成试听。先确认版本、文本和预算，重试前核对已有音频。

## 示例

仅用于工作流插件代码 · 列出公共音色，使用已有样音试听

```ts
import { listVoices } from 'huasheng-flow-sdk'

export async function getVoiceSample(signal?: AbortSignal) {
  const { voices } = await listVoices({ voice_type: 0 }, { signal })
  return voices[0]?.engines[0]?.preview_url
}
```

仅用于工作流插件代码 · 获得批准后合成配音

```ts
import { tts } from 'huasheng-flow-sdk'

export function narrate(text: string, voice_id: number, voice_type: 0 | 1, signal?: AbortSignal) {
  return tts({ text, voice_id, voice_type, subtitle: true }, { signal })
}
```

## 可选的导演说明

需要导演判断时，把下方内容按任务调整后放入 `skills/use-tts/SKILL.md`。已有同类任务时合并到原说明中。

```md
---
name: use-tts
description: "文稿和音色已确定，需要新配音时使用。只试听音色或已有可用配音时跳过合成。"
---

优先用工作流步骤 `synthesize_voices`，同一操作只执行一次。缺少该步骤时使用会话已开放的工具 `list_voices`、`tts`。
用 `capabilities describe tts --lang zh` 核对用法，旧版没有目录时查本次会话的工具说明。入口缺失或无权限时说明原因并停止。
tts 每次按字数扣积分，音色试听用现成的 preview_url。
执行前确认授权和预算。结果不明时先核对，避免重复扣费。
需要选音色时先用 list_voices，试听用现有样音。仅在获准后合成需要更新的段落，保存音频引用并核对时长。
```
