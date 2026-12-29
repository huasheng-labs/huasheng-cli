# Build a map scene

[简体中文](atlas.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe atlas`

Compile local spatial data and camera settings into a self-contained HTML map for offline viewing or recording.

## When to use it

Use for a flat map, rotating globe or terrain relief. Select fields, colors, dates and camera motion for the story.

- **Runs on** Sandbox
- **Director** Use the sandbox command `atlas`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples atlas --scope script`. Choose one route.
- **Check command** `atlas build --help`
- **TypeScript SDK (Flow plugin code and director Bun scripts)** `huasheng-flow-sdk/runtime` · `atlas`
- **Input** Need map data? Run capabilities describe geo. Pass scene.json or stdin (-). Layers reference local GeoJSON or Geo grids in draw order. Use rows, time and value for related metrics. Resolve sources from the scene directory or the working directory for inline scenes.
- **Output** Write a new HTML file in an existing folder and return dimensions, duration, frame rate, version and layer counts. Use map for vectors and grids, globe for points and lines, or relief for elevation grids.
- **Cost** Local builds cost no points. A separate video recording is billed per second. See capabilities describe html-to-video.

Use complete inputs from the same snapshot. Pages contain layer data. Keep the site in a dedicated directory with scripts and source files outside. Check visuals, layers, counts and duration before recording.

## Examples

Build an eight-second map from features.geojson. For data, run capabilities describe geo

```sh
mkdir -p site
printf '%s\n' '{"view":"map","durationMs":8000,"layers":[{"source":"features.geojson"}]}' | atlas build - --out site/index.html --json
```

Director sandbox script · Prepare features.geojson (see capabilities describe geo) and an empty site folder. Run bun --no-install ./map.ts

```ts
import { atlas } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const page = await atlas.build({
    scene: { view: 'map', layers: [{ source: 'features.geojson' }], durationMs: 8000,
      camera: [{ atMs: 0, zoom: 1 }, { atMs: 8000, zoom: 1.4 }] },
    out: 'site/index.html',
  })
  console.log(page.out, page.durationMs, page.layers)
}
```

Flow plugin code only · In a plugin, read scene.json and its adjacent files from the project. Use an existing site directory

```ts
import { join } from 'node:path'
import { atlas } from 'huasheng-flow-sdk/runtime'

export function buildShot(signal: AbortSignal) {
  const dir = process.env.CLAUDE_PROJECT_DIR
  if (!dir) throw new Error('Missing project directory')
  return atlas.build({ scene: join(dir, 'scene.json'), out: join(dir, 'site/index.html') }, { signal })
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-atlas/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-atlas
description: "Use for a flat map, rotating globe or terrain relief. Select fields, colors, dates and camera motion for the story."
---

Use the sandbox command `atlas`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples atlas --scope script`. Choose one route.
Check `capabilities describe atlas --lang en`. Without the catalog, check `command -v atlas` and `atlas build --help`. If the entry or access is missing, explain and stop.
Check local files and fields. See capabilities describe geo for new data. Build with atlas build, preview the page and verify completeness. Only record if video is needed and the budget permits. Use a single recording route.
```
