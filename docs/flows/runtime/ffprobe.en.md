# Inspect media files

[简体中文](ffprobe.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe ffprobe`

Read duration, dimensions, codecs and audio or video tracks.

## When to use it

Use to verify duration, resolution or tracks on import or review. Skip if reliable metadata is already available.

- **Runs on** Sandbox
- **Director** Use the sandbox command `ffprobe`.
- **Check command** `ffprobe -help`
- **Input** A project media file and fields to inspect.
- **Output** Use -of json for format and streams. format.duration is usually a string in seconds and may be missing.
- **Cost** Reads the file locally in the sandbox.

Convert seconds to milliseconds before comparing shot lengths. Treat absent fields as unknown.

## Examples

Read duration and track metadata

```sh
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,width,height -of json input.mp4
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-ffprobe/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-ffprobe
description: "Use to verify duration, resolution or tracks on import or review. Skip if reliable metadata is already available."
---

Use the sandbox command `ffprobe`.
Check `capabilities describe ffprobe --lang en`. Without the catalog, check `command -v ffprobe` and `ffprobe -help`. If the entry or access is missing, explain and stop.
Inspect without writing. Compare dimensions, duration and tracks. Report only mismatches and avoid transcoding without approval.
```
