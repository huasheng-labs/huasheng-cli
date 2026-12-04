# SDK 0.5 → 0.6: MCP protocol and official tools

SDK 0.6 is a protocol migration. Use a Runtime supporting MCP `2026-07-28`. Changing the SDK download URL alone is not enough: migrate your MCP servers, update the lockfile, rebuild and publish. Previously packaged Flows do not update automatically.

## Plugin servers

| 0.5.x | 0.6.0 |
| --- | --- |
| Peer dependency `@modelcontextprotocol/sdk` 1.x | `@modelcontextprotocol/server` 2.x |
| `import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'` | `import { McpServer } from '@modelcontextprotocol/server'` |
| `await server.connect(new StdioServerTransport())` | `serveStdio(() => createServer())` (`@modelcontextprotocol/server/stdio`), one server instance per connection |
| `inputSchema: { a: z.string() }` | `inputSchema: z.object({ a: z.string() })` |
| Handler `extra.signal` / `extra._meta` / `extra.sendNotification` | `ctx.mcpReq.signal` / `ctx.mcpReq._meta` / `ctx.mcpReq.notify` |
| `server.server.elicitInput(...)` blocks for an answer | Remove it: the 0.6 platform does not handle `inputRequired`; calls returning it fail with `NOT_SUPPORTED` |
| `.mcp.json` remote server `type: "sse"` | Only `type: "http"` (Streamable HTTP) is supported |

1. Replace `@modelcontextprotocol/sdk` with `@modelcontextprotocol/server` in `package.json`, upgrade `huasheng-flow-sdk` to 0.6.0 and reinstall.
2. Update each server entry point as above. Register tools in `createServer()` and store project state in files, not on the server instance. `serveFlowProject` usage is unchanged.
3. A handler that asks a question runs twice: once before asking and once with the answer. Avoid side effects before the question.
4. To log to the platform, declare `capabilities: { logging: {} }` on the server and use `ctx.mcpReq.log(level, data)`.
5. Rebuild `dist/` and test model tools, questions, project rename and preview locally before publishing a new Flow version.



Migrate servers depending on `@modelcontextprotocol/sdk` to `@modelcontextprotocol/server` 2.4.0. The client dependency is `@modelcontextprotocol/client` 2.4.0. Do not just replace package names: tool callbacks and progress APIs have changed too.

```ts
import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { z } from 'zod'

function createServer() {
  const server = new McpServer({ name: 'my-flow', version: '0.1.0' })
  server.registerTool('hello', {
    description: 'Return a greeting',
    inputSchema: z.object({ name: z.string() }),
  }, async ({ name }) => ({ content: [{ type: 'text', text: `Hello ${name}` }] }))
  return server
}
serveStdio(createServer)
```

For project data, continue using `serveFlowProject(provider)`; the SDK creates the server for the matching protocol. `notifyFlowProjectUpdated()` and official tool functions still use `HUASHENG_MCP_URL` and `HUASHENG_MCP_TOKEN` injected by the Runtime. Do not leave the old `connect(new StdioServerTransport())` in the new plugin. For complete tool callbacks, cancellation and progress examples, use the PLUGIN-SPEC and Runtime template for this version.

## Official tools

SDK 0.6 covers the current gateway’s 13 tools, adding `generateBgm`. `listBgm`, `recommendBgm` and `ossUploadPresign` are all available.

- Speech APIs continue from 0.5, including adaptation of legacy gateway ASR fields; see [the 0.5 migration guide](MIGRATION-0.5.en.md).
- `generateBgm` creates a billable job. Do not actually call it when verifying the tool catalog.
- `ossUploadPresign` only signs. Calculate the size and MD5 from the real file, then upload using the returned headers. Never pass placeholders.
- The gateway tool schema defines the parameters. Generated SDK results do not replace gateway permission and application checks.

## Acceptance checks

Update dependencies and the lockfile in the container; run typecheck and application tests. Verify `hs flow dev` connects to the tool and project data servers, the web editor displays and edits snapshots, and cancellation and progress work. Only then pack/publish. Keep Linux dependencies in the regular project source directory; do not overwrite them with another installation on the host.

## Next release (unpublished; version assigned at release)

Compatible with existing usage; no code changes required.

- A snapshot with nodes that would leave the page in full-screen chat now triggers SDK and platform warnings, not rejection. This happens when the picture track contains neither a video / image / prefab with `src` nor a `pending` / `failed` placeholder (e.g. only ordinary placeholders and audio).
- Check that after storyboard confirmation the Flow immediately submits a skeleton with one `pending` placeholder per shot and notifies the platform, then replaces each shot with actual visuals and notifies again after each. Waiting until everything is done or using a plain `placeholder` without `pending` leaves users in chat with no visible progress. See “When the page enters the editor” and “Progressive production: submit a skeleton, then replace each shot” in [Project snapshots](PROJECT-SNAPSHOT.en.md). Update the plugin’s `skills/project-snapshot` copy yourself; it does not update automatically.
- New `getPointBalance` reads the project owner’s Huasheng credit balance (`total_remain` / `package_remain` / `single_remain` / `frozen_amount`); it is read-only and does not spend credits. The model tool `get_point_balance` is already live on the gateway; Flows on older SDKs can instruct their agent to call it directly.
- Check `total_remain` before starting work, dispatching a batch of subagents or making bulk paid calls. Tell the user first if funds are insufficient. A failed query (`-502`, or retryable `-503` if one user has too many queued calls) does not indicate insufficient funds. See “Check the balance before spending” in the [development handbook](DEVELOPMENT.en.md).

## 0.6.24

Compatible with existing usage; no code changes required.

- hs: breaking command renames — film show is now project show --timeline, view ls/rpc/call is now host views/rpc/call (see hs help host), capabilities is now hs account's capabilities field (--locale moves there too), and material add --caption is now --with-caption. Fixed: the Windows browser launch no longer breaks on & in the login URL; hs auth login --json now streams hs.login_url to stdout immediately, and a piped non-JSON login prints the plain URL on stdout. SDK 0.6.24 (compatible): the balance tool and llm() docs, select_plugin in the first-turn guide, plugin watermark switches for export, permanent html-to-video addresses documented. Runtime: handoff on Flow switch no longer truncates, base image rebuilt as base.Dockerfile.

## 0.6.23

Compatible with existing usage; no code changes required.

- SDK 0.6.23 (compatible, no code changes): agents and plugin code can read the user's remaining Huasheng credits (MCP tool get_point_balance and an SDK call); list_voices returns preview samples, so previewing a voice no longer runs tts or spends credits; a snapshot whose subtitles overlap or are out of order is accepted with a warning (start >= end is still rejected); a snapshot that would keep the project page on the full-screen chat (no video, image or prefab with src and no pending or failed placeholder) is accepted with a warning; project covers are limited in format and size, and a cover that could not be copied no longer rejects the snapshot. Docs explain how to submit a pending skeleton early and replace it shot by shot, and how timeline.subtitles differs from presentation.scripts. Runtime: a failed save of the finished video is no longer retried forever; switching Flows takes the hand-off run id from the new instance. hs: Flow detail pages read DESCRIPTION.md; hs flow edit also reports DESCRIPTION.md problems.

## 0.6.22

Compatible with existing usage; no code changes required.

- Snapshot `presentation` accepts an optional project cover `cover: { url }` (type `Cover`). If present it replaces the cover in the project list and sidebar; if absent the former cover stays, or a platform placeholder appears if none was ever provided. The project list no longer substitutes the skill cover. On acceptance the platform downloads and stores the image, so temporary URLs work; change the URL to change the cover. A URL that is not http / https, cannot be read, lacks a .png / .jpg / .jpeg / .webp suffix, is not JPEG / PNG / WebP, or exceeds 10 MB causes rejection of the whole snapshot in this release. Use 16:9, at least 640×360; make a separate landscape cover for portrait videos. See “Project cover” in [Project snapshots](PROJECT-SNAPSHOT.en.md). The plugin’s `skills/project-snapshot` copy is not automatically updated; add the changes yourself if using covers.

## 0.6.21

Compatible with existing usage; no code changes required.

- SDK 0.6.21 (compatible, no code changes): a rejected snapshot reason names the field path and the media node (type and name), so the agent can find and fix the field; serveFlowProject takes an optional onSnapshotRejected callback; asset_move no longer reports success when nothing moved. Runtime: user-level memory is off by default and only project memory is kept; when a plugin's helper model is not on the gateway list the main model is used, and the user is told when a subagent model was unavailable; load errors shown to users no longer name the plugin id; the platform's model and SDK identity lines are replaced with neutral wording.

## 0.6.20

Code changes may be needed:

- The duration limit is back: each background task (workflow, background subagent or background Bash) may run at most 60 minutes before the platform stops it and tells the main agent. Version 0.6.19 removed this together with the subagent count limits, but a running task prevents sandbox reclamation: a task that never ends would keep the sandbox open forever. Subagent counts still follow Claude Code.
- As in 0.6.1, the SDK again has zero dependencies; it no longer declares peer `@modelcontextprotocol/server`. A bare `registerTool` callback throwing `FlowProjectError` loses its code: the agent sees `-500`. Wrap callbacks with `withFlowErrors(handler)` from `huasheng-flow-sdk` (templates ship an equivalent in `src/tool-errors.ts`), or return an `isError` result containing `structuredContent`. Keep any `@modelcontextprotocol/server` imported by the plugin in its own `dependencies` (already in the template; keep the entry added by `hs flow upgrade` since 0.6.16). The Runtime image no longer installs it for the SDK and `hs flow upgrade` no longer adds it.
- `notifyAgent` no longer returns `noted`, only `started` / `queued` / `duplicate`. Results recorded while the agent is busy are saved with the project snapshot: a new instance starts the turn even after reclamation or replacement, and an already delivered `id` remains `duplicate`. Calls during reclamation fail with `FlowProjectError`; the result has not been delivered. Catch the exception.

## 0.6.19

Compatible with existing usage; no code changes required.

- The platform-specific limits (200 subagents per workflow, 50 dispatches per turn, 60-minute background tasks) are removed. Claude Code allows up to 1,000 agents per workflow run. (0.6.20 restored the background task duration limit.) Split large workflows into batches and put long-running steps in plugin tools.

## 0.6.18

No breaking changes or code changes required. Subagents, workflows and background tasks return to standard Claude Code behavior:

- `hs-thinking-effort` and `peanut.thinking` in agent definitions still load but are ignored; pack warns. Use the official `effort` to control reasoning depth. Use `llm()` with `thinking_effort: 'none'` for one-shot decisions without reasoning.
- Subagents no longer need a plugin agent: workflow `agent()` can call tools without `agentType`. Only `ask_question` remains unavailable to subagents (they have no question channel).
- `Workflow` follows Claude Code: models may write scripts on the fly for dynamic workflows. The tool is available even when the plugin ships no workflow scripts.
- Agents can communicate using `SendMessage`, `ListAgents` and the task list (`TaskCreate` / `TaskGet` / `TaskList` / `TaskUpdate`); use `SendMessage` to continue work with a finished subagent.

## 0.6.17

Compatible with existing usage; no code changes required.

- SDK 0.6.17 / Runtime 0.2.0-preview.31 (compared with SDK 0.6.15 / Runtime preview.28): notifyAgent() wakes the agent when a plugin background task finishes. @modelcontextprotocol/server is now a peer dependency of the SDK, so errors thrown by plain registerTool handlers keep their business codes; templates and the Runtime image install it, and hs flow upgrade adds it to projects that lack it. Snapshots whose canvas size is not a positive integer are rejected. html-to-video prints its result as single-line JSON. validate no longer starts a platform-notes round. The SDK manuals now document the Huasheng platform extension fields (hs-* / peanut), llm() and hs-thinking-effort. Runtime preview.29 and preview.30 are superseded; preview.29 could not start (missing @modelcontextprotocol/server).

## 0.6.16

Compatible with existing usage; no code changes required.

- SDK 0.6.16 (compatible): notifyAgent() wakes the agent when a plugin background task finishes; @modelcontextprotocol/server is now a peer dependency (templates already install it), so errors thrown by plain registerTool handlers keep their business codes; snapshots whose canvas size is not a positive integer are rejected. Runtime: html-to-video prints its result as single-line JSON; validate no longer starts a platform-notes round.

## 0.6.15

Compatible with existing usage; no code changes required.

- New `llm()` makes one model request per call from plugin code (system, text/image messages, `max_tokens`, `model`, `thinking_effort`). The platform adds credentials, but no system prompt or tools. Use it for one-shot tasks such as selecting images, segmenting sentences or translating, instead of calling the model gateway from Bash or spawning a subagent. See “Calling a model from plugin code (llm)” in PLUGIN-SPEC.
- Agent Bash no longer has the model gateway address/credentials (`ANTHROPIC_BASE_URL` / `ANTHROPIC_AUTH_TOKEN` / `ANTHROPIC_API_KEY`) or the local endpoint token; other instance credentials do not enter the CLI either. Move direct Bash model calls into plugin tools using `llm()`. `html-to-video` still works.
- Agent reasoning uses `hs-thinking-effort`: `none` disables it; `low` / `medium` / `high` / `xhigh` / `max` enable it at the specified depth. Platform frontmatter extensions use the `hs-` prefix. Legacy `peanut.thinking` still works, with a pack warning to rename it. Main agent reasoning uses only `peanut.model` in `plugin.json`.

## 0.6.14

Compatible with existing usage; no code changes required.

- SDK 0.6.14 (compatible, no code changes): the handbook now lists the supported platforms correctly (the CLI runs on macOS, Windows x64 and glibc Linux x64; local init, dev and pack run on macOS 13 or later and on Windows x64 with WSL 2, and full local development is not yet verified on Intel Macs) and explains how to add a dependency: update package.json and bun.lock (bun add --lockfile-only), then restart hs flow dev; never run bun add inside hs flow shell. New SDK versions download from a new address; existing projects keep theirs. Runtime: a crashed server's record names its exit code or signal and keeps the last stderr lines; when plugin logs are rate-limited, the dropped-line count is reported when the second ends even if no further log arrives; the Claude Code unrecognized_model warning is logged at debug level; the web page again detects edits made to an outdated project snapshot.

## 0.6.13

Compatible with existing usage; no code changes required.

- fix(flow): follow-up fixes for rejection feedback and persistence authorization; fix: issue a platform-turn message run after a project-snapshot rejection while the agent is idle; fix: sync asset library deletions to material search; fix: update project-snapshot submission documentation; fix: BOSS resource bucket handling in snapshot submission; fix(flow-runtime): integrate Flow quality fixes; feat(flow-pro): two-level memory — main agents consistently use memory: project; add Chinese and English instructions to user-level MEMORY.md.

## 0.6.12

Compatible with existing usage; no code changes required.

- feat: persist the latest snapshot permanently; feat(flow): persist finished-video MT to agent-sidecar and use billable mt_to_video for export.

## 0.6.1

The SDK distribution and packaging process changes, not MCP usage. When upgrading from 0.6.0:

1. The SDK specification `docs/PROJECT-SNAPSHOT.md` now describes snapshots. The SDK no longer ships `skills/mt-project` or syncs it during dependency installation. New projects receive `skills/project-snapshot` (`SKILL.md`, `project-snapshot.d.ts`, `mt-project.d.ts`) at initialization, including `ProjectSnapshot`, chapter and subtitle types readable by the runtime agent. In older projects remove the `package.json` `postinstall` (`bun scripts/sync-sdk-skills.ts`), `scripts/sync-sdk-skills.ts`, and `skills/mt-project/` from `.gitignore`. Replace `skills/mt-project` and `.claude/skills/mt-project` with the new `PROJECT-SNAPSHOT.md`, `dist/project-snapshot.d.ts` and `dist/mt-project.d.ts`. Keep the old directory names or update references in agents and other skills if renaming. Commit these copies to your repository.
2. The SDK has no peer dependencies: zod and the MCP SDK are bundled. Installing the SDK no longer requires installing either. List `@modelcontextprotocol/server` and `zod` in the plugin’s own `dependencies` if its source imports them. The public `PROJECT_METHODS` type is no longer a zod schema; only `safeParse` is guaranteed.
3. Packaging no longer builds for the plugin or selects files by allowlist: `hs flow pack` / `publish` zip the whole project and then validate it. `peanut.assets` is ignored. Put unwanted paths in a root `.flowpackignore` (gitignore syntax; copy the new template, excluding at least `node_modules/` and credentials). Historically hs ran `scripts.build` in this version; later versions removed platform building and watching. Consult the current DEVELOPMENT handbook. `hs flow pack` now defaults to `.flow/pack/`; remove old zip files from the project root or they will go into the next package.
4. Rebuild, actually run dev, pack and inspect the zip contents before publishing a new Flow version.

For complete usage see the [plugin specification](PLUGIN-SPEC.en.md).

## 0.6.3

**Breaking rename: unchanged code fails at build time with `No matching export ... searchVideoMaterial`.** The official gateway no longer exposes `search_video_material` over MCP; it uses `material_search`. Accordingly the SDK replaces `searchVideoMaterial` with `materialSearch`. 0.6.3 also adds `searchFootage`, which queries the footage library by entity, category, aspect ratio and other filters, and supports image-based search.

| 0.6.2 `searchVideoMaterial` | 0.6.3 `materialSearch` |
| --- | --- |
| `queries: [text]` | `query: text` (one query) |
| `tts_duration` (milliseconds, required) | `duration_ms` (optional; filters out clips that are too short) |
| `filter_mode: 'strict' \| 'relaxed'` | Removed; if there are no results, drop `duration_ms` or rewrite `query` and retry |
| `user_picked_list` | `exclude_clip_uuids` (`clip_id` of selected material, up to 50) |
| Orchestration fields `caller`, `search_origin`, `original_query`, `scene_*`, etc. | Removed; the platform supplies identity |
| Returns `candidate_list[].clip_uuid / download_url` | Returns `candidates[].clip_id / video_url` |
| — | New `requirement` (reranking requirements), `recall_material_source` (0 cloud, 1 own uploads, 2 mixed) |

See `searchVideos` in the template’s `src/project.ts`: search with the narration duration first, then drop `duration_ms` if no results.

`htmlToVideo` and `mtToVideo` arguments and results also change (the gateway converts according to the MCP contract; typecheck catches old usage):

| Function | 0.6.2 | 0.6.3 |
| --- | --- | --- |
| `htmlToVideo` arguments | `source`, `duration` (seconds), `with_audio`, `screenshots` | `url` (http(s) or `data:text/html;base64,…`; uploading first via `ossUploadPresign` is recommended), `duration_ms`; no audio or screenshots |
| `htmlToVideo` result | `video.mp4_url` (HEVC alpha), `video.webm_url`, `video.screenshots`, `blank`/`jank` quality scores | `video_url` (webm, VP9 alpha), `width`/`height`/`fps`/`duration_ms` |
| `mtToVideo` arguments | `project`, `name`, `force`, `awmark` | `project`, `target_prefab_id`; no `force` or watermark parameters |
| `mtToVideo` result | `video.mp4_url`, `video.webm_url`, `video.duration` (seconds), `progress`, etc. | `video_url` (mp4), `width`/`height`/`fps`/`duration_ms` |
| `imageGeneration` / `videoGeneration` | Gateway tools `image_generation` / `video_generation` | Functions and arguments unchanged; underlying tools now `basic_image_generation` / `basic_video_generation` |

Flows relying on HEVC alpha mp4, screenshots or quality scores must use the webm result or extract frames themselves.

Version 0.6.3 is also distributed only via BOSS. The internal ffmpeg parameter schema moves to the Runtime; public SDK types no longer reference zod. Other APIs are unchanged.

## 0.6.4

The tool catalog was regenerated from the current gateway. **Three breaking changes: typecheck will report old usage after upgrading.**

| Function | 0.6.3 | 0.6.4 |
| --- | --- | --- |
| `imageGeneration` | Gateway `basic_image_generation`; `prompt`, `reference_image`, `size` (`2K`/`3K`/`4K`), `output_format` | Gateway `image_generation`; `model` (required, `Seedream-5.0-lite` / `-pro` / `-flash` / `Seedream-5.5`), `prompt`, `ratio` (required), `reference_image_urls`, `resolution` (`1K`/`2K`), `background`, `number`; read `image_urls` |
| `videoGeneration` | Gateway `basic_video_generation`; `model`, `content[]` (`type` plus `text` / `image_url` / `video_url` / `audio_url`), `duration` (seconds), `ratio` | Gateway `video_generation`; `model`, `prompt`, `duration_ms` (milliseconds), `ratio`, `resolution`, `first_last_frame_urls`, `reference_image_urls`, `reference_video_urls`, `reference_audio_urls` |
| `webSearch` | Combined web/image search: `query`, `resource_types`, `top_k` / `web_top_k` / `image_top_k`, `sites`, etc.; unrestricted result structure | Web pages only: `query`, `count`, `sites`, `block_sites`, `after` / `before` (`YYYY-MM-DD`); returns `results[].{title, url, date, summary, site_name}` |

For images use the new `webImageSearch`: `query`, `count`, `block_sites`, `after` / `before`, `image_size`, `image_ratio`, `image_format`. Returns `results[].{title, url, date, image: {url, width, height}}`; images have been copied to publicly accessible URLs.

For image generation see the template’s `src/flow.ts`.

New asset library functions: `assetList`, `assetGet`, `assetAdd`, `assetMove`, `assetDelete`, `assetFolderCreate`, `assetFolderDelete`. `assetAdd` spends user credits; do not actually call it for validation.

The `materialSearch` function and parameters are unchanged, but the gateway no longer prefixes `clip_id` with `hs://clip/`. The returned `clip_id` is the bare material uuid; `exclude_clip_uuids` accepts only uuids. This gateway change also affects 0.6.3 plugins. Remove prefix-stripping code; prefixed values in `exclude_clip_uuids` are no longer recognized.

`searchFootage` is removed; use `materialSearch`. `FFMPEG_TOOL` and `ffmpegDescription` are no longer SDK exports (their schema and description live in the Runtime); `ffmpeg()` is unchanged.

## 0.6.5

No breaking changes. `htmlToVideo` again returns `console`: page console output grouped by level (`{ log: [...], info: [...], ... }`), omitted if the page produces none.

## 0.6.11

Compatible with existing usage; no code changes required.

- Agent definitions now accept `peanut.thinking` (`disabled` / `adaptive`) to turn reasoning off or on per agent. Disable it for one-shot decisions like scoring images or splitting sentences: this runs several times faster and saves output tokens. If omitted, inherit the main agent’s setting.
- In a workflow, `agent(prompt, { effort })` sets reasoning depth per call, overriding `effort` in the agent definition. See “Per-agent reasoning (`peanut.thinking`) and effort” in PLUGIN-SPEC.
- The 0.6.10 migration notes now include a ready-to-copy adapter file.

## 0.6.10

Breaking changes; run typecheck after upgrading. Both ffmpeg and web recording are now ordinary sandbox commands, no longer executed by the platform on your behalf:

- `ffmpeg()` is removed. Run the image’s `ffmpeg` / `ffprobe` directly in the plugin process (e.g. `Bun.spawn(['ffmpeg', ...])`). It uses sandbox CPU and memory and any files the plugin process can access, without the project-only restriction or 900-second timeout. Transcode long videos in background tasks.
- `htmlToVideo()` is removed. Use `html-to-video` (`html-to-video ./slides --duration-ms 8000 --out clips/slides.webm`; stdout is one JSON object). Parameters and results match the old `htmlToVideo`. See “html-to-video command” in PLUGIN-SPEC.
- Models no longer have platform tool `mcp__peanut_platform__ffmpeg`; agents use `ffmpeg` in Bash. Replace that tool name in agent/skill text with “run ffmpeg in Bash”.
- The default template’s `src/project.ts` records the title card using `html-to-video`; follow its example.

If there are many call sites, add a small file preserving the old signatures. In your application, import `ffmpeg` / `htmlToVideo` from it instead of `from 'huasheng-flow-sdk'`. The result fields stay the same, including `exit_code` / `stderr` / `video_url` / `duration_ms` / `console`:

```ts
// src/sandbox-commands.ts
export async function ffmpeg(input: { args: string[]; timeout_seconds?: number }, opts: { signal?: AbortSignal; cwd?: string } = {}) {
  const proc = Bun.spawn(['ffmpeg', '-hide_banner', ...input.args], { cwd: opts.cwd ?? process.cwd(), stdout: 'pipe', stderr: 'pipe', signal: opts.signal })
  const timer = input.timeout_seconds ? setTimeout(() => proc.kill(), input.timeout_seconds * 1000) : undefined
  try {
    const [stdout, stderr, exit_code] = await Promise.all([new Response(proc.stdout).text(), new Response(proc.stderr).text(), proc.exited])
    return { exit_code, stdout, stderr }
  } finally { clearTimeout(timer) }
}

export async function htmlToVideo(
  args: { url: string; width?: number; height?: number; fps?: number; duration_ms?: number; screenshots_ms?: number[] },
  opts: { signal?: AbortSignal } = {},
) {
  const argv = ['html-to-video', args.url]
  if (args.width) argv.push('--width', String(args.width))
  if (args.height) argv.push('--height', String(args.height))
  if (args.fps) argv.push('--fps', String(args.fps))
  if (args.duration_ms) argv.push('--duration-ms', String(args.duration_ms))
  if (args.screenshots_ms?.length) argv.push('--screenshots-ms', args.screenshots_ms.join(','))
  const proc = Bun.spawn(argv, { stdout: 'pipe', stderr: 'inherit', signal: opts.signal })
  const [out, code] = await Promise.all([new Response(proc.stdout).text(), proc.exited])
  const r = JSON.parse(out || '{}')
  if (code !== 0 || r.ok === false) throw new Error(`html-to-video failed (exit code ${code}): ${r.error ?? ''}`)
  return r
}
```

The old `ffmpeg()` resolved paths relative to the project directory. Set `cwd` to that directory (the `serveFlowProject` project root) to retain that behavior. You no longer need to download files into the project directory before processing just because platform ffmpeg could only access that directory.

## 0.6.9

Breaking changes: run typecheck after upgrading.

- Official tool functions’ `onProgress` argument type is now `ProgressReport` (same shape as new `reportProgress`); `GatewayProgress` is no longer exported. Forward directly with `onProgress: (p) => reportProgress(ctx, p)`.
- `META_TIMEOUT_MS` (tool timeout now comes from `.mcp.json` `timeout`, below) and `HUASHENG_MCP_SOCKET_ENV` (agent Bash no longer runs ffmpeg via the platform endpoint) are no longer exported.

Additions and behavior changes:

- `reportProgress(ctx, { progress, total?, message? })` reports progress to the caller during plugin tool execution. The platform resets its timer and displays progress to the user. Within one call, the SDK adjusts non-increasing values to keep them strictly increasing.
- Without a server `timeout` in `.mcp.json`, a tool call times out after 5 minutes without a result or progress, with a maximum duration of 125 minutes. An explicit `timeout` (milliseconds, as in Claude Code) is a hard limit. See “Timeouts” in PLUGIN-SPEC.
- The platform does not support `inputRequired`; calls returning it fail with `NOT_SUPPORTED`.
- The sandbox image installs ffmpeg / ffprobe as ordinary Bash and plugin-process commands, without project-/user-directory or timeout restrictions. The platform `ffmpeg` tool and SDK `ffmpeg()` are unchanged in this release.
- New `html-to-video` command in Bash and plugin processes: record a web page, a local directory or `.html` to video (no corresponding SDK function). See “html-to-video command” in PLUGIN-SPEC.
- New official tool `personMatting` (extracts a human foreground as a transparent-background webm). `listVoices` takes optional `category` (public voice category) and returns `category` for each voice. `htmlToVideo` takes optional `headers` (up to 8 request headers for same-origin requests during recording).

## 0.6.8

Most Flows only need rebuilding. Check two things:

- **Error codes**: new `ErrorCode` (`-400` to `-699` reserved for the platform), optional `FlowProjectError` options `{ retryable, detail }`, and `retryable` in error results. Use `PLUGIN_CODE_MAX` (`-1000`) or lower for custom plugin codes. Throwing a platform-range `FlowProjectError` other than `-500 / -401 / -422 / -501 / -502` (e.g. your own `-404`) yields `-500`, with a stderr notice off-platform. Official tool failures now preserve the gateway code and `retryable` rather than always returning `-502`.
- **`imageGeneration` `model`**: use actual gateway model names `doubao-seedream-5-0-260128` / `doubao-seedream-5-0-pro-260628` / `doubao-seedream-5-0-flash-260915` / `doubao-seedream-5-5-261028`. Old `Seedream-5.0-lite` style names fail typecheck; the gateway already accepts only the new names.

The rest are additions only: `log.debug/info/warn/error` writes platform issue records; tool descriptions list each model’s resolution, duration and reference material limits; `tts` `audio_url` and asset library video/audio `url` are temporary; sandbox agent Bash can use `ffmpeg` / `ffprobe` via the platform’s local endpoint (see PLUGIN-SPEC); PLUGIN-SPEC now documents `peanut.sandbox` in `plugin.json`.

## 0.6.7

A copy of 0.6.6 was left on BOSS, but no Runtime pinned it. Use 0.6.7 directly.

No breaking changes, only optional fields. `htmlToVideo` now accepts `screenshots_ms` (milliseconds, fractions allowed, at most 10). Its result adds `screenshot_urls` (original rendered PNG frames in `screenshots_ms` order), `mp4_url` (HEVC alpha version of the same recording), `blank` (blank-frame ratio) and `jank` (frame-drop score). `webImageSearch` adds `safe_search`.

## English

SDK 0.6 requires a matching Runtime with MCP `2026-07-28`. Migrate custom servers to `@modelcontextprotocol/server` 2.4.0 and `serveStdio(createServer)`, update handler/context APIs and lockfiles, then rebuild existing Flows. Merely replacing the SDK tarball does not migrate a v1 server. `serveFlowProject` handles the project-data server. Gateway connection variables and project-update notifications remain unchanged.

The SDK covers 13 gateway tools, including `generateBgm`. Voice APIs and legacy ASR field adaptation are retained. BGM generation is billable. Upload presigning requires real file size and MD5 and still requires an upload. Verify types, server connections, editor snapshots, cancellation and progress inside the container before packing and publishing.

Next SDK release (unpublished; version set at release time) is compatible: no code changes. A snapshot that has nodes but keeps the project page in full-screen chat (no `video` / `image` / `prefab` node with a `src` and no `pending` / `failed` placeholder on the picture track, for example only plain placeholders and audio) now gets a warning, not a rejection. Recommended: check that your Flow publishes a skeleton with one pending placeholder per clip right after the user confirms the storyboard, notifies the platform, then replaces placeholders clip by clip and notifies after each. Publishing the first snapshot only when everything is done, or using plain placeholders as the skeleton, keeps users in chat with no visible progress. See "When the page enters the editor" and "Progressive production: submit a skeleton, then replace each shot" in PROJECT-SNAPSHOT.md; update the plugin's own `skills/project-snapshot` copy yourself. New `getPointBalance` returns the project owner's points (`total_remain` / `package_remain` / `single_remain` / `frozen_amount`); it is read-only and free. The model tool `get_point_balance` is already live on the gateway, so a Flow on an older SDK can tell the model to call it in its agent instructions. Recommended: check once before starting, before dispatching a batch of sub-agents and before bulk paid calls; compare with `total_remain` and tell the user first if it is not enough. A failed query (`-502`, or `-503` when one user has too many queued calls, retryable) does not mean the balance is low. See "Check the balance before spending" in DEVELOPMENT.en.md.

SDK 0.6.22 is compatible: no code changes. Snapshot `presentation` accepts an optional project cover `cover: { url }` (type `Cover`). When present it becomes the cover in the project list and sidebar; when absent the previous cover is kept; a project that never had one shows the platform placeholder. The project list no longer uses the Flow cover in place of a project cover. The platform downloads and stores the image when it accepts the snapshot, so expiring URLs work; a new cover needs a new URL. A URL that is not http / https, cannot be read, does not end in .png / .jpg / .jpeg / .webp, is not JPEG / PNG / WebP or is over 10 MB rejects the whole snapshot. Use 16:9, at least 640×360; portrait videos need a separate landscape cover. See "Project cover" in PROJECT-SNAPSHOT.md. The plugin's own `skills/project-snapshot` copy is not updated automatically; add the cover section yourself if you use it.

SDK 0.6.20 may need code changes. The background task duration limit is back: each background task (workflow, background subagent, background Bash) runs at most 60 minutes, then the platform stops it and tells the main agent. 0.6.19 had removed it with the subagent count limits, but a sandbox cannot be reclaimed while a background task runs. Subagent counts still follow Claude Code. The SDK is dependency-free again as since 0.6.1 and no longer declares `@modelcontextprotocol/server` as a peer: a bare `registerTool` callback that throws `FlowProjectError` loses its code and the agent sees `-500`. Wrap tool callbacks with `withFlowErrors(handler)` (from `huasheng-flow-sdk`; templates ship the same helper in `src/tool-errors.ts`) or return an `isError` result with `structuredContent` yourself. Keep `@modelcontextprotocol/server` in the plugin's own `dependencies` (templates have it; keep the entry `hs flow upgrade` added since 0.6.16). The Runtime image no longer installs it for the SDK and `hs flow upgrade` no longer adds it. `notifyAgent` no longer returns `noted`, only `started` / `queued` / `duplicate`. Results kept while the agent is busy are saved with the project snapshot, so a new instance still starts that turn after recycling, and an `id` already delivered stays `duplicate` across instances. A call made while the instance is being recycled fails with `FlowProjectError` and the result is not delivered; catch it.

SDK 0.6.19 is compatible: no code changes. The platform's own limits (200 subagents per workflow, 50 spawns per turn, 60-minute background tasks) are gone; Claude Code's own limit of 1,000 agents per workflow run applies.

SDK 0.6.18 is compatible: no code changes. Subagents, workflows and background tasks return to standard Claude Code behaviour. `hs-thinking-effort` and frontmatter `peanut.thinking` still load but no longer take effect (pack warns); use the official `effort`, and `llm()` with `thinking_effort: 'none'` for one-shot judgements. Workflow `agent()` no longer needs a plugin `agentType`; only `ask_question` stays blocked for subagents. `Workflow` accepts inline scripts (dynamic workflows) and is offered even when the plugin ships no workflow script. Agent messaging is open: `SendMessage`, `ListAgents` and the task list tools; continue a finished subagent with `SendMessage`.

SDK 0.6.15 is compatible: no code changes. New `llm()` sends one model request from plugin code (system, text and image messages, `max_tokens`, `model`, `thinking_effort`); the platform adds the credentials and no system prompt or tools. Use it for one-shot judgements instead of calling the model gateway from Bash or spawning a subagent. Bash no longer has the model gateway address or credentials (`ANTHROPIC_BASE_URL` / `ANTHROPIC_AUTH_TOKEN` / `ANTHROPIC_API_KEY`) or the local endpoint token, and other instance credentials stay out of the CLI; move Bash-side model calls into a plugin tool that calls `llm()`. `html-to-video` keeps working. Agent reasoning is set with `hs-thinking-effort` (`none`, or `low` / `medium` / `high` / `xhigh` / `max`), and platform frontmatter fields use the `hs-` prefix; `peanut.thinking` still loads with a pack warning. The main agent's reasoning follows `peanut.model` in `plugin.json`.

SDK 0.6.11 is compatible: no code changes. Agent definitions accept `peanut.thinking` (`disabled` / `adaptive`) to turn reasoning off or on per agent (quick one-shot judgements run several times faster without it; omitted means the main agent's setting), and workflow `agent(prompt, { effort })` sets the reasoning depth per call. See PLUGIN-SPEC.

SDK 0.6.10 has breaking changes; run the type checker after upgrading. `ffmpeg()` is removed: run the image's `ffmpeg` / `ffprobe` directly from the plugin process (for example `Bun.spawn(['ffmpeg', ...])`); it uses the sandbox's own CPU and memory and the files the process can access, without the old project-directory and 900-second limits. `htmlToVideo()` is removed: use the `html-to-video` command (same parameters and result fields; stdout is one JSON object, see PLUGIN-SPEC). Models no longer get the platform tool `mcp__peanut_platform__ffmpeg`; agents run `ffmpeg` in Bash, so replace that tool name in agent and skill text. The default template records its title card with `html-to-video`.

SDK 0.6.9 has breaking changes; run the type checker after upgrading. The `onProgress` argument of gateway functions is now `ProgressReport` and `GatewayProgress` is no longer exported, so `onProgress: (p) => reportProgress(ctx, p)` forwards directly. `META_TIMEOUT_MS` (tool timeouts now come from the server `timeout` in `.mcp.json`) and `HUASHENG_MCP_SOCKET_ENV` are no longer exported. New: `reportProgress(ctx, { progress, total?, message? })` reports progress from a plugin tool (the platform restarts its timer and shows it); values that do not increase within a call are bumped to stay strictly increasing. Without a server `timeout`, a tool call times out after 5 minutes with no result or progress (at most 125 minutes); with `timeout` (milliseconds, as in Claude Code) it is a hard limit. `inputRequired` is not supported and fails with `NOT_SUPPORTED`. The sandbox image ships `ffmpeg` / `ffprobe` as plain commands for Bash and plugin processes (the platform `ffmpeg` tool and SDK `ffmpeg()` are unchanged), and a new `html-to-video` command records a web page, local directory or `.html` file (no SDK function; see PLUGIN-SPEC). New gateway function `personMatting` (person matting to a transparent-background webm); `listVoices` takes an optional `category` and returns it per voice; `htmlToVideo` takes optional `headers` (at most 8, sent with same-origin requests).

SDK 0.6.8: most Flows only need a rebuild. Two things to check. Errors: `ErrorCode` (platform range `-400`…`-699`) and optional `FlowProjectError` options `{ retryable, detail }` are added, and error results carry `retryable`. Custom plugin codes must be `PLUGIN_CODE_MAX` (`-1000`) or lower; a thrown code inside the platform range other than `-500 / -401 / -422 / -501 / -502` (for example `-404`) is rewritten to `-500`, with a stderr notice off-platform. Failed official tools now return the gateway's code and `retryable` instead of always `-502`. `imageGeneration` `model` values are now the gateway's model names (`doubao-seedream-5-0-260128`, `doubao-seedream-5-0-pro-260628`, `doubao-seedream-5-0-flash-260915`, `doubao-seedream-5-5-261028`); the old `Seedream-5.0-lite` style names no longer type-check (the gateway already accepts only the new names). Additions only otherwise: `log.debug/info/warn/error` (recorded as platform issues), per-model limits in tool descriptions, temporary-URL notes for `tts` and asset-library media, `ffmpeg` / `ffprobe` available to the agent's Bash through the platform host, and the `peanut.sandbox` spec in PLUGIN-SPEC.

SDK 0.6.7 (0.6.6 was uploaded but never pinned; use 0.6.7) adds optional fields only: `htmlToVideo` takes `screenshots_ms` (milliseconds, fractions allowed, at most 10) and returns `screenshot_urls` (rendered-frame PNGs in the same order), `mp4_url` (HEVC-with-alpha version of the same recording), `blank` (blank-frame ratio) and `jank` (frame-drop score); `webImageSearch` takes `safe_search`.

SDK 0.6.5 adds `console` back to the `htmlToVideo` result (page console output grouped by level, omitted when empty); nothing else changes.

SDK 0.6.4 regenerates the gateway catalog and breaks callers: `imageGeneration` and `videoGeneration` now use the new `image_generation` / `video_generation` protocols (`model`, `prompt`, `ratio`, plus `duration_ms` and URL-list references for video); `webSearch` searches web pages only (`query`, `count`, `sites`, `block_sites`, `after` / `before`) and image search moves to the new `webImageSearch`; `searchFootage` is removed in favour of `materialSearch`; asset-library functions (`assetAdd`, `assetGet`, `assetList`, `assetMove`, `assetDelete`, `assetFolderCreate`, `assetFolderDelete`) are added. The gateway no longer prefixes `materialSearch` `clip_id` with `hs://clip/`, and `exclude_clip_uuids` accepts bare uuids only (this also affects 0.6.3 plugins). `FFMPEG_TOOL` and `ffmpegDescription` are no longer exported; `ffmpeg()` is unchanged. Run the type checker after upgrading.

SDK 0.6.3 has breaking gateway changes. `searchVideoMaterial` is replaced by `materialSearch` (`query` instead of `queries`, optional `duration_ms` instead of `tts_duration`, `exclude_clip_uuids` instead of `user_picked_list`, no `filter_mode` or orchestration fields; results are `candidates[].clip_id` / `video_url`); `searchFootage` is new. `htmlToVideo` takes `url` and `duration_ms` (no audio or screenshots) and returns `video_url` (VP9 webm with alpha) plus `duration_ms`. `mtToVideo` takes `project` and `target_prefab_id` (no `force` or watermark) and returns `video_url` (mp4) plus `duration_ms`. `imageGeneration` / `videoGeneration` keep their signatures. Follow the template's `src/project.ts` and `src/flow.ts`.

SDK 0.6.1 changes packaging, not MCP usage. The SDK bundles zod and the MCP SDK and has no peer dependencies. The project snapshot guide moves to `docs/PROJECT-SNAPSHOT.md` and is copied into `skills/project-snapshot` once at init. Packing no longer builds or selects files: it zips the whole project minus `.flowpackignore`, then checks the extracted package; Later releases removed platform build and watch; see the current DEVELOPMENT handbook.

Next release (unpublished; version set at release time) has three breaking changes. `imageGeneration` now calls `image_generation`: `model` (required), `prompt`, `ratio` (required), optional `reference_image_urls`, `resolution`, `background`, `number`; read `image_urls`. `videoGeneration` now calls `video_generation`: `model`, `prompt`, `duration_ms`, `ratio`, optional `resolution` and reference URL lists. `webSearch` searches web pages only (`query`, `count`, `sites`, `block_sites`, `after`/`before`) and returns `results[]`; use the new `webImageSearch` for images. `htmlToVideo` returns `console` again (page console output grouped by level; omitted when empty). New asset functions: `assetList`, `assetGet`, `assetAdd` (charges credits), `assetMove`, `assetDelete`, `assetFolderCreate`, `assetFolderDelete`. The gateway no longer prefixes `materialSearch` `clip_id` with `hs://clip/`; it is the bare clip uuid for every SDK version, so drop any prefix handling.
