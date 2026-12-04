# Upgrading a Flow project

[简体中文](upgrading.zh.md) · **English**

Move a Flow project to newer SDK and Runtime versions. Each project keeps its pinned versions until
you upgrade it. Upgrading hs itself or the plugin does not change a Flow project.

For general hs CLI upgrades, see [Install](../install.md).

## Check each project

In the Flow directory (read-only; it starts no engine and changes no file):

```bash
hs flow upgrade --check
hs flow upgrade --check --json     # for scripts and AI clients
```

It lists the current pin, the SDK and Runtime this hs recommends, what each release in between
changed, which of those releases change the SDK API (marked "code may need edits"), whether the
current pin can still run dev, and the next command.

JSON fields: `current`, `target`, `up_to_date`, `breaking` (some step needs code changes),
`steps[]` (`sdk_version`, `runtime_version`, `breaking`, `summary`, and `migration.zh` /
`migration.en` with the migration notes), `dev_supported`, `next_command`.

## Change code (only for steps that change the SDK API)

Search your source for the old APIs and update them using the
[SDK migration notes](reference/sdk/MIGRATION-0.6.en.md) before you
upgrade. That saves a failed upgrade round. Recent changes to watch for:

| SDK | What changed | What to do |
| :--- | :--- | :--- |
| 0.6.10 | `ffmpeg()` and `htmlToVideo()` are removed; models no longer get the platform tool `mcp__peanut_platform__ffmpeg` | Run the image's `ffmpeg` / `ffprobe` / `html-to-video` commands from plugin code (example below); in agent and skill text, replace that tool name with "run ffmpeg in Bash" |
| 0.6.9 | `onProgress` takes `ProgressReport`; `GatewayProgress`, `META_TIMEOUT_MS` and `HUASHENG_MCP_SOCKET_ENV` are no longer exported | Use `onProgress: (p) => reportProgress(ctx, p)`; set tool timeouts with `timeout` (milliseconds) on the server in `.mcp.json` |
| 0.6.8 | `imageGeneration` `model` takes gateway model names; custom error codes must be `-1000` or lower | Use names such as `doubao-seedream-5-0-260128`; move your own error codes below `-1000` |
| 0.6.4 | New `imageGeneration` / `videoGeneration` parameters; `webSearch` searches web pages only; `searchFootage` is removed | Update parameters as the migration notes show; search images with `webImageSearch`; use `materialSearch` |

Replacements for SDK 0.6.10, inside the plugin process:

```ts
// ffmpeg: uses the sandbox's own CPU and memory and any file the plugin process can access
const proc = Bun.spawn(['ffmpeg', '-y', '-i', 'in.mp4', 'out.webm'], { cwd: projectDir, stderr: 'pipe' })
if ((await proc.exited) !== 0) throw new Error(await new Response(proc.stderr).text())

// Record a web page: stdout is one JSON object with the fields htmlToVideo returned; on failure ok is false and the exit code is non-zero
const rec = Bun.spawn(['html-to-video', url, '--duration-ms', '8000', '--width', '1920', '--height', '1080'], { stdout: 'pipe' })
const result = JSON.parse(await new Response(rec.stdout).text())
if (!result.ok) throw new Error(result.error)
```

With many call sites, add one small module that keeps the old function signatures and implements
them with these commands, then change only the imports. All options are in the
[SDK specification](reference/sdk/PLUGIN-SPEC.en.md). Run long transcodes
as background tasks.

## Upgrade the project

```bash
git status                       # commit or stash your changes first; the upgrade compares files
hs flow upgrade                  # move to the SDK and Runtime this hs recommends
hs flow upgrade --to 0.6.9       # or pick an SDK version this hs provides
```

Stop every `hs flow dev` session of the project first. The upgrade:

1. copies the project to a temporary directory and changes the SDK and Runtime pins in the copy;
2. installs dependencies in the new Runtime, runs the `build` from `flow.pack.json`, type-checks,
   and loads the plugin;
3. only if all of that succeeds, replaces the project's `package.json`, `bun.lock` and
   `flow.runtime.json` (and writes `flow.pack.json` if needed). If any step fails, the project is
   unchanged.

A failed build or type check names the missing export or the wrong type and ends by pointing to
`hs flow upgrade --check`. Fix the code following that step's migration notes and run
`hs flow upgrade` again. If project files change during the upgrade, it stops with `FLOW_BUSY`;
run it again. `hs flow upgrade` never downgrades.

## Verify and commit

```bash
hs flow dev                      # develop on the new Runtime; run one chat on the page
hs flow pack                     # check the package
git add package.json bun.lock flow.runtime.json flow.pack.json && git commit
hs flow publish                  # only when you want to release a new version
```

Cloud projects that already exist keep the Flow version they were created with. Projects created
after you publish a new version use it.

## Troubleshooting

| Symptom | Cause and fix |
| :--- | :--- |
| `hs flow dev` reports `FLOW_RUNTIME_UPGRADE_REQUIRED` | The project's Runtime is too old. Run `hs flow upgrade --check`, then `hs flow upgrade` |
| `FLOW_SDK_INCOMPATIBLE` | `package.json` or `bun.lock` no longer matches the pin (edited by hand or a merge conflict). Restore those files from version control, or run `hs flow upgrade` |
| `--to` reports `INVALID_INPUT` | This hs does not provide that SDK version; the error lists the ones it does. For a newer version, run `hs upgrade` first |
| `UPGRADE_FAILED` | The download, checksum, permissions or package manager failed, and your current hs is unchanged. Read the message and retry; for network problems, try again later or install with npm |

## Where to go next

| You want to | Read |
|---|---|
| Understand the project layout | [The project](project.md) |
| Debug a failed upgrade | [Debugging](debugging.md) |
| Publish a new version | [Publishing](publishing.md) |
