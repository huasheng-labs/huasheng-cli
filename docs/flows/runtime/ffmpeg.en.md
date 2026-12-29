# Trim and transcode media

[简体中文](ffmpeg.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe ffmpeg`

Change the dimensions, duration or encoding of audio and video in the sandbox.

## When to use it

Use when an existing asset needs trimming, scaling or transcoding. Skip for metadata checks or compliant assets.

- **Runs on** Sandbox
- **Director** Use the sandbox command `ffmpeg`.
- **Check command** `ffmpeg -help`
- **Input** A local file, target specification and fresh output path.
- **Output** A media file with logs on stderr. Check the result with ffprobe.
- **Cost** Consumes sandbox compute and disk space. Longer clips may require a longer timeout.

Use -n to protect existing files. In code, pass an argument array and forward cancellation.

## Examples

Scale to 720 pixels wide and keep the original

```sh
ffmpeg -n -i input.mp4 -vf scale=720:-2 resized.mp4
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-ffmpeg/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-ffmpeg
description: "Use when an existing asset needs trimming, scaling or transcoding. Skip for metadata checks or compliant assets."
---

Use the sandbox command `ffmpeg`.
Check `capabilities describe ffmpeg --lang en`. Without the catalog, check `command -v ffmpeg` and `ffmpeg -help`. If the entry or access is missing, explain and stop.
Inspect the source first. Convert only what is needed to a fresh path. Verify tracks, duration and dimensions before using the result.
```
