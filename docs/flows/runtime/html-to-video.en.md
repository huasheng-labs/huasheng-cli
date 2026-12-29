# Record a web page as video

[简体中文](html-to-video.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe html-to-video`

Capture an autoplaying HTML animation as a clip with transparency.

## When to use it

Use for a finished page animation that needs a video clip. Skip for debugging, stills or project title edits.

- **Runs on** Huasheng platform
- **Director** Prefer `record_html_clips` and perform each operation once. If the step is absent, use the sandbox command `html-to-video`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples html-to-video --scope script`. Choose one route.
- **Check command** `html-to-video --help`
- **TypeScript SDK (Flow plugin code and director Bun scripts)** `huasheng-flow-sdk/runtime` · `htmlToVideo`
- **Input** A URL, directory with index.html or HTML file. Set the duration in milliseconds using --duration-ms or the SDK option durationMs.
- **Output** Check ok in the single JSON line from the command. Save video_url and check the duration and blank frames. Use --out or the SDK option out to save the video. A CLI code or SDK HtmlToVideoError.platformCode of -606 means insufficient credits. Stop submitting new recordings. The SDK never retries automatically, even when retryable is true.
- **Cost** Platform recording is billed per second. Reading help does not start a recording.

Recording local pages in development uploads the entire site directory, including the parent directory for a single HTML file. Isolate required assets and exclude secrets and unrelated files.

## Examples

Inspect options only

```sh
html-to-video --help
```

Record six seconds in portrait after checking the budget and upload directory

```sh
html-to-video ./cards/title --width 1080 --height 1920 --duration-ms 6000 --out clips/title.webm
```

Director sandbox script · Record ./site/index.html. Save record.ts next to the site directory. After checking the budget run bun --no-install ./record.ts

```ts
import { htmlToVideo } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const result = await htmlToVideo({ target: './site', durationMs: 8000 })
  console.log(result.video_url)
}
```

Flow plugin code only · Check that the project SDK exports this module. Forward the cancellation signal from the handler

```ts
import { htmlToVideo } from 'huasheng-flow-sdk/runtime'

export async function recordClip(target: string, durationMs: number, signal: AbortSignal) {
  const result = await htmlToVideo({ target, durationMs }, { signal })
  return result.video_url
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-html-to-video/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-html-to-video
description: "Use for a finished page animation that needs a video clip. Skip for debugging, stills or project title edits."
---

Prefer `record_html_clips` and perform each operation once. If the step is absent, use the sandbox command `html-to-video`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples html-to-video --scope script`. Choose one route.
Check `capabilities describe html-to-video --lang en`. Without the catalog, check `command -v html-to-video` and `html-to-video --help`. If the entry or access is missing, explain and stop.
Platform recording is billed per second. Reading help does not start a recording.
Check approval and budget first. Reconcile uncertain results before retrying.
Recording local pages in development uploads the entire site directory, including the parent directory for a single HTML file. Isolate required assets and exclude secrets and unrelated files.
Check existing visuals and narration length. Submit only changed shots, once per ID. In the default Flow check clip_id, ok and the saved visual. Keep scripts outside the site directory and verify SDK support in this sandbox. Save video_url. If the download fails or the outcome is unclear, check existing results before proceeding. Never retry automatically via another route.
```
