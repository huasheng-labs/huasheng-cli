# Select a voice and synthesize narration

[简体中文](tts.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe tts`

Turn approved text into narration with optional subtitles.

## When to use it

Use when the script and voice are settled and new audio is required. Skip synthesis for previews or reusable audio.

- **Runs on** Huasheng platform
- **Director** Prefer `synthesize_voices` and perform each operation once. If the step is absent, use the tools exposed in this session `list_voices`, `tts`.
- **TypeScript SDK (Flow plugin code only)** `huasheng-flow-sdk` · `listVoices`, `tts`
- **Input** Text, voice_type and the selected engine voice_id from listVoices.
- **Output** Keep the full signed audio_url. The duration_ms and srt fields may be absent.
- **Cost** Each tts call costs points by text length. Use existing preview_url samples for auditions.

Avoid generating auditions. Check the engine, text and budget, and look for existing audio before retrying.

## Examples

Flow plugin code only · List public voices and use existing samples

```ts
import { listVoices } from 'huasheng-flow-sdk'

export async function getVoiceSample(signal?: AbortSignal) {
  const { voices } = await listVoices({ voice_type: 0 }, { signal })
  return voices[0]?.engines[0]?.preview_url
}
```

Flow plugin code only · Call this function only after synthesis is approved

```ts
import { tts } from 'huasheng-flow-sdk'

export function narrate(text: string, voice_id: number, voice_type: 0 | 1, signal?: AbortSignal) {
  return tts({ text, voice_id, voice_type, subtitle: true }, { signal })
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-tts/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-tts
description: "Use when the script and voice are settled and new audio is required. Skip synthesis for previews or reusable audio."
---

Prefer `synthesize_voices` and perform each operation once. If the step is absent, use the tools exposed in this session `list_voices`, `tts`.
Check `capabilities describe tts --lang en`. Without the catalog, check the current tool descriptions. If the entry or access is missing, explain and stop.
Each tts call costs points by text length. Use existing preview_url samples for auditions.
Check approval and budget first. Reconcile uncertain results before retrying.
Use list_voices if a voice is needed. Audition existing samples. Synthesize only approved changes. Save the audio reference and check duration.
```
