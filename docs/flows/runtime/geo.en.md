# Query geographic data

[简体中文](geo.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe geo`

Discover available datasets and read vector features, raster values and related records for this project.

## When to use it

Use for coverage checks, attributes, point samples or map inputs. Use Atlas directly if complete files are already local.

- **Runs on** Huasheng platform
- **Director** Use the sandbox command `geo`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples geo --scope script`. Choose one route.
- **Check command** `geo --help`
- **TypeScript SDK (Flow plugin code and director Bun scripts)** `huasheng-flow-sdk/runtime` · `geo`, `createGeo`
- **Input** Run in director Bash or a plugin handler. Find IDs with datasets. Inspect fields, tiers, dates and bands with dataset. Coordinates use WGS84 longitude then latitude. A bbox is west, south, east, north.
- **Output** Use features for GeoJSON, rows for related records, samples for point values, grid for a sized JSON grid and pixels for a native GeoTIFF with a mask. Save data with --out and use --json for machine-readable receipts.
- **Cost** Reads currently cost no points. The platform records usage. Help is offline.

Follow next_cursor for datasets. For features and rows, has_previous or a nonempty next_cursor marks a partial result. Export from the first page with --out, verify the exit code and count, then see capabilities describe atlas for mapping. Pin the version across reads and refresh the whole set if it changes. Partition large areas or use SDK batch iterators.

## Examples

Inspect the catalog and export options

```sh
geo datasets --kind vector --limit 5 --json
geo features --help
```

Set the vector ID and version from the catalog and export a window

```sh
geo dataset "$ID" --version "$VERSION" --json
geo features "$ID" --bbox 120,30,121,31 --version "$VERSION" --out features.geojson --json
```

Director sandbox script · Save as discover.ts and run bun --no-install ./discover.ts to inspect one catalog page

```ts
import { geo } from 'huasheng-flow-sdk/runtime'

if (import.meta.main) {
  const page = await geo.listDatasets({ limit: 5 })
  console.log(page.version, page.datasets.map(d => [d.id, d.kind]), page.status)
}
```

Flow plugin code only · Count vector features in batches with cancellation in a handler

```ts
import { createGeo } from 'huasheng-flow-sdk/runtime'

export async function countFeatures(id: string, version: string, signal: AbortSignal) {
  const client = createGeo({ signal })
  let count = 0
  for await (const page of client.readFeatureBatches(id, { version, bbox: [120, 30, 121, 31], geometry: 'none' })) {
    count += page.features.length
  }
  return count
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-geo/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-geo
description: "Use for coverage checks, attributes, point samples or map inputs. Use Atlas directly if complete files are already local."
---

Use the sandbox command `geo`. For scripted work, use `huasheng-flow-sdk/runtime` in the sandbox. See `capabilities examples geo --scope script`. Choose one route.
Check `capabilities describe geo --lang en`. Without the catalog, check `command -v geo` and `geo --help`. If the entry or access is missing, explain and stop.
Check IDs and version with geo datasets, then run geo <operation> --help. Report counts, versions and file names only. Check paging, coverage and invalid cells. Resolve missing data before passing files to Atlas.
```
