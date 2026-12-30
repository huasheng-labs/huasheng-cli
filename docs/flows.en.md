# Develop a Flow with hs

[hs overview](overview.en.md)　·　[简体中文](flows.md)

A Flow turns a way of making videos into a reusable program. Use hs to create a project, try it locally, check the package and submit it for review. If you only want one video, [use an existing Flow](videos/with-a-flow.en.md).

- **First Flow**　[Build a science Flow from a template](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md) on your own or with a coding assistant.
- **Existing project**　Open the source directory. Read `sdkVersion` in `flow.runtime.json` and consult the [SDK docs and types](flows/reference/sdk.en.md) installed in the project. The [development guides](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.en.md) cover individual tasks.
- **Ready to ship**　Read about [review and publication](flows/publishing.en.md) or [upgrading the SDK and Runtime](flows/upgrading.en.md).

## What you need

[Install hs and sign in](install.en.md). Local development requires desktop Google Chrome. The engine managed by hs supports macOS 13 or later and Windows x64 with WSL 2. Intel Macs are supported, but the full development process has not yet been verified on Intel hardware.

On these two platforms, the first start downloads a reusable local engine (several hundred MiB). Source stays in your project directory. hs keeps its own data under `~/.hs`. **Creating projects and chatting on the development page spend credits.**

## Commands during development

| Step | Command | How to check the result |
|---|---|---|
| Create | `hs flow init science-video` | The new directory has a narrated-video starter and pinned versions in `flow.runtime.json`. Skip this for an existing project. |
| Try | Run `hs flow dev` in the Flow directory | Open this session’s URL in Chrome and check the director’s behavior. Restart dev after editing the source. |
| Check | In another terminal, run the `hs flow shell <session-id>` printed by dev | Run project checks in the shell. The starter uses `bun run typecheck`. Edit files in the source directory on your computer. |
| Pack | Exit the shell, stop this dev session and run `hs flow pack` in the source directory | Check the file list, entry points and warnings. Packing does not publish. |
| Submit | `hs flow publish` | [Your first submission](flows/publishing.en.md#first-publication) requires a cover, name and summary. Record the Flow ID, version and review stage. |
| Upgrade | `hs flow upgrade --check` | This only checks. Read the [upgrade steps](flows/upgrading.en.md) before deciding to update. |

Each `hs flow dev` session runs a copy of the project as it was at startup. Once checks and packing pass, try a different input on the development page to verify the confirmation steps and the resulting video.

## Test several projects at once

Each `hs flow dev` session gets its own container. Sessions on the same local engine share CPU and memory. If previews slow down or you see a low-memory warning, run `hs flow resources` in another terminal. This works without signing in and leaves stopped engines off. The managed macOS engine requires hs 0.7.9 or later for these checks. The managed WSL 2 engine on Windows x64 and the Linux setup described below require hs 0.7.10 or later.

Find your session ID to check CPU use (100% means one core) and current memory. Managed engines include cache in memory usage and also report peak usage and available memory. Compare `OOM kills` before and after an operation to see whether any processes were killed for lack of memory. The engine count covers all its sessions. A reading of `n/a` means the metric is unavailable. Press Ctrl+C in an unused dev terminal to free its resources. Closing the browser leaves dev running.

If a session exits unexpectedly, check again for up to three recorded out-of-memory events from the last seven days. Match the session ID and time against the log. Exit code 137 or an engine-wide count alone cannot identify the affected session. The engine can lose events before hs reads them, so an empty history cannot rule out memory pressure.

### Primary macOS engine (hs 0.7.9 and later)

On macOS, hs sizes the primary engine according to the computer's memory, capped at the number of logical CPUs on the host.

| Computer memory | Default primary engine CPUs / memory |
|---|---|
| Below 16 GiB | 2 / 4 GiB |
| 16 to under 32 GiB | 4 / 6 GiB |
| 32 to under 64 GiB | 6 / 12 GiB |
| 64 GiB or more | 8 / 16 GiB |

Manual settings override these defaults. For example, run `hs flow configure --cpus 4 --memory-gib 8` for 4 CPUs and 8 GiB. Specify both values as whole numbers. Stay within the logical CPU count, allocate at least 2 GiB, and leave at least 2 GiB for macOS. Run `hs flow configure --reset` to restore automatic sizing. Settings stay on this computer and apply the next time the primary engine starts after it goes idle. Active sessions continue. Temporary engines use at most 2 CPUs and 3 GiB. The platform manages cloud resources separately.

### Per-container limits on Windows and Linux (hs 0.7.10 and later)

- **Windows x64**　Use the WSL 2 engine managed by hs. Available memory reflects headroom in WSL. hs leaves `.wslconfig` unchanged.
- **Linux**　You need a local Docker engine with the Runtime image pinned by your project already installed. Set `HS_FLOW_DOCKER` to the absolute path of the Docker client and verify that it connects to the local engine through a Unix socket. hs does not install a Linux engine. Session CPU and memory usage come from `docker stats`. Engine headroom, peak usage and OOM counts show as `n/a` when they cannot be measured reliably.

With hs 0.7.10 or later, run `hs flow resources --json` first. Check `scope` to see whether the settings apply to the engine or each container. Check `mode` to see whether a manual setting is active. On Windows and Linux, hs uses the engine defaults with no additional limit unless you set one.

Run `hs flow configure --cpus 2 --memory-gib 4` to cap each container used for dependency installation, builds and the running session at 2 CPUs and 4 GiB, starting with your next `hs flow dev`. Two simultaneous sessions can still use 8 GiB in total. Leave room for the system and other applications. Run `hs flow configure --reset` to clear the limits. Both commands leave running sessions and shared engine settings unchanged.

## Delegate to a coding assistant

[Connect your assistant](connect.en.md) and open a directory it may write to. Describe how the Flow should handle different inputs. Save the actual test request for the Huasheng development page.

```text
Develop a Huasheng Flow. Users provide [input] and get [output].
Wait for their confirmation at [step].
First run hs docs read flows.
Edit the existing Flow in its source directory
or create a new one with hs flow init science-video.
Never overwrite an existing directory.
Check the SDK docs and types installed in the project
against the version pinned in flow.runtime.json.
Check existing steps and hs docs read flows/runtime
before adding tools.
Keep fixed steps in code.
Include only task instructions the director needs.
Add a search hint only if I ask for a role that can explore.
Tell me what the director will see and which steps cost credits.
Run hs flow dev and give me the session ID and URL.
Do not use --script, create a video project on my behalf,
send messages or spend credits.
Run the project checks in the matching hs flow shell <session-id>.
Wait for me to finish testing, stop this dev session,
then run hs flow pack.
Report the changes, check results,
warnings and any behavior still unverified.
Do not upgrade or publish.
```

## Find commands and next steps

Run `hs version` to check your installed version. `hs docs list` lists the guides bundled with it. Reading the guides requires no sign-in.

| Task | Read offline |
|---|---|
| Get started or find project files | `hs docs read flows/quickstart` · `hs docs read flows/project` |
| [Find sandbox commands, SDK functions and director guidance](flows/runtime.en.md) | `hs docs read flows/runtime` |
| Debug or look up an error | `hs docs read flows/debugging` · `hs docs read reference/errors` |
| Test a new version, follow review or go public | `hs docs read flows/publishing` |
| Review SDK and Runtime upgrades | `hs docs read flows/upgrading` |

[Command reference](reference/cli.en.md#flows) · [News brief example](https://github.com/huasheng-labs/huasheng-flows/blob/main/examples/news-brief/README.en.md) · [Ranking example](https://github.com/huasheng-labs/huasheng-flows/blob/main/examples/tier-list/README.en.md) · [Voice picker](https://github.com/huasheng-labs/huasheng-flows/blob/main/packages/voice-picker/README.en.md)
