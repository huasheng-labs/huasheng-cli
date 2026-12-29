# Sandbox commands and SDK quick reference

[简体中文](runtime.md) · **English**

Choose a task to see its inputs, outputs, costs, examples and optional director instructions. To read offline, append the ID in the last column to `flows/runtime/`, as in `hs docs read flows/runtime/html-to-video --lang en`.

<!-- capabilities:start -->

| Task | Sandbox command | TypeScript SDK | Director entry if available | ID |
|---|---|---|---|---|
| [Record a web page as video](runtime/html-to-video.en.md) | `html-to-video` | `htmlToVideo` (plugin and script) | `record_html_clips` | `html-to-video` |
| [Inspect media files](runtime/ffprobe.en.md) | `ffprobe` | — | `ffprobe` | `ffprobe` |
| [Trim and transcode media](runtime/ffmpeg.en.md) | `ffmpeg` | — | `ffmpeg` | `ffmpeg` |
| [Preview and debug pages](runtime/chrome-devtools.en.md) | `chrome-devtools` | — | `chrome-devtools` | `chrome-devtools` |
| [Run a separate browser](runtime/chrome-headless-shell.en.md) | `chrome-headless-shell` | `launch` (plugin only) | `chrome-headless-shell` | `chrome-headless-shell` |
| [Check the points balance](runtime/point-balance.en.md) | — | `getPointBalance` (plugin only) | `get_point_balance` | `point-balance` |
| [Search for footage](runtime/material-search.en.md) | — | `materialSearch` (plugin only) | `search_clip_videos` | `material-search` |
| [Select a voice and synthesize narration](runtime/tts.en.md) | — | `listVoices`, `tts` (plugin only) | `synthesize_voices` | `tts` |
| [Query geographic data](runtime/geo.en.md) | `geo` | `geo`, `createGeo` (plugin and script) | `geo` | `geo` |
| [Build a map scene](runtime/atlas.en.md) | `atlas` | `atlas` (plugin and script) | `atlas` | `atlas` |

<!-- capabilities:end -->

## Choose what the director needs

Check existing Flow steps first. Reading this page or importing the SDK adds no director instructions. In new projects, `AGENTS.md`, `CLAUDE.md` and `.claude/skills/` guide the coding assistant and stay out of the default package.

| Need | Author action |
|---|---|
| Unused capability | Leave the Flow unchanged. |
| Fixed step | Call the SDK or command in plugin code. Expose a business step through MCP only if the director needs to invoke it. |
| A decision for a specific task | Update the existing guide or adapt `capabilities guide <id>` in `skills/<name>/SKILL.md`. The director can see the name and description. Put the steps in the body. |
| A role may explore | Check Bash access and put a short hint only in that role's `agents/<role>.md`. Find the main role in `settings.json`. |

For the last case only, adapt this line to the Flow.

> When existing steps fall short, run `capabilities search <keyword>`, then check usage and cost with `capabilities describe <id>`. For scripts, see `capabilities examples <id> --scope script`. Stop before any unapproved spending.

## From data to a map

On the host, run `hs docs read flows/runtime/geo --lang en` for [Geo](runtime/geo.en.md) or `hs docs read flows/runtime/atlas --lang en` for [Atlas](runtime/atlas.en.md). Run the `hs flow shell <session-id>` command printed by `hs flow dev` to inspect help and build maps from local files. Run authenticated reads in director Bash or a plugin handler.

1. **Select data.** Find IDs with `geo datasets --json`. Inspect type, fields, extent and snapshot with `geo dataset "$ID" --json`. Pin one `version` for all reads.
2. **Prepare files.** Use `features` for vectors, `rows` for related records and `grid` for continuous or categorical grids. Save complete data with `--out`. Use `pixels` for native values with a mask or `samples` for individual coordinates.
3. **Build the shot.** See `atlas build --help` for scene fields. For the narrated starter, confirm narration with `get_project`, set `durationMs` to the rounded value of `seconds * 1000` and match the camera timing. Use 1920×1080 at 30 fps. Run `mkdir site && atlas build scene.json --out site/index.html --json`. Verify layer counts, valid cells, joined records and duration.
4. **Record if needed.** In the starter, put the verified self-contained page at `clips/<clip_id>.html` and pass only `clip_ids` to `record_html_clips`. Local development uploads all of `clips/`. A custom Flow can record `site/` via [htmlToVideo](runtime/html-to-video.en.md) and save the result itself. Check cost and upload scope first. Choose one recording route per shot.

## Check your project's versions

This reference ships with hs. For local development, `flow.runtime.json` pins `runtimeVersion` and `sdkVersion`. Verify functions against the installed [SDK types](reference/sdk.en.md). The platform deploys the cloud runtime separately. Check commands and exposed tools in the target session before release.

Call the SDK in Flow plugin handlers. Keep module imports free of requests. The director uses existing Flow steps first. For TypeScript written in the project workspace, choose examples marked “Director sandbox script”. Keep imports from the main SDK entry and browser module in plugin code. Reading the catalog grants no access.

Run `hs flow dev` from the project directory. Use the printed `hs flow shell <session-id>` command to enter that session. In sandboxes with `capabilities`, run these offline lookups without an `hs` prefix. They only read documentation and leave recording untouched.

```sh
capabilities search "record webpage"
capabilities describe html-to-video
capabilities examples html-to-video --scope script
capabilities guide html-to-video
```

Search shows the top 5 matches. Use `capabilities list` for the catalog, `--json` for all matches and `--lang zh` or `--lang en` to select a language. In older sandboxes without the catalog command, check recording support with `command -v html-to-video` and `html-to-video --help`. If a command is missing, check your session and versions. Use `hs flow upgrade --check` to compare versions. An installed command does not prove access or available credits. Development chat and production can spend credits.

## Verify director script support

Check separately in the director's actual Bash session. For [webpage recording](runtime/html-to-video.en.md), these commands check the path and function type without starting a recording.

```sh
command -v html-to-video
bun --no-install -e 'console.log(typeof (await import("huasheng-flow-sdk/runtime")).htmlToVideo)'
```

Expect a command path followed by `function`. Save the script from the detail page as `record.ts` alongside the `site/` directory in the project workspace. Local development uploads the whole site directory. Recording is billed by the second. Check saved results, approval and budget before running `bun --no-install ./record.ts`. Verify plugin and script support separately. Plugins use the SDK installed in the project and scripts use the module supplied by the sandbox. If the result is uncertain, check saved records before trying another route.

Alternatively, ship the script as `skills/trend-clip/record.ts`. Explain in the guide when to run `bun --no-install "$CLAUDE_PLUGIN_ROOT/skills/trend-clip/record.ts"`. Check the file list from `hs flow pack`. Task directories are read-only. Write output to the project workspace. Test both a request that should trigger the task and one that should skip it.

[Teach the director when to use sandbox capabilities](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/runtime.en.md) · [Check the SDK](reference/sdk.en.md) · [Debugging](debugging.en.md)
