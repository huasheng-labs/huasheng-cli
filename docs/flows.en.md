# Develop a Flow with hs

[简体中文](flows.md) · **English**

A Flow turns a way of making videos into a reusable program. Use hs to create a project, try it locally, check the package and submit it for review. If you only want one video, [use an existing Flow](videos/with-a-flow.en.md).

- **First Flow**　[Build a science Flow from a template](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md) on your own or with a coding assistant.
- **Existing project**　Open the source directory. Read `sdkVersion` in `flow.runtime.json` and consult the [SDK docs and types](flows/reference/sdk.en.md) installed in the project. The [development guides](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.en.md) cover individual tasks.
- **Ready to ship**　Read about [review and publication](flows/publishing.en.md) or [upgrading the SDK and Runtime](flows/upgrading.en.md).

## What you need

[Install hs and sign in](install.en.md). Local development requires desktop Google Chrome and macOS 13 or later or Windows x64 with WSL 2. Intel Macs are supported, but the full development process has not yet been verified on Intel hardware.

The first start downloads a reusable local engine (several hundred MiB). Source stays in your project directory. hs keeps its own data under `~/.hs`. **Creating projects and chatting on the development page spend credits.**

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

## Delegate to a coding assistant

[Connect your assistant](connect.en.md) and open a directory it may write to. Describe how the Flow should handle different inputs. Save the actual test request for the Huasheng development page.

```text
Develop a Huasheng Flow. Users provide [input] and get [output]. Wait for their confirmation at [step]. First run hs docs read flows. Edit the existing Flow in its source directory or create a new one with hs flow init science-video. Never overwrite an existing directory. Check the SDK docs and types installed in the project against the version pinned in flow.runtime.json.
Check existing steps and hs docs read flows/runtime before adding tools. Keep fixed steps in code. Include only task instructions the director needs. Add a search hint only if I ask for a role that can explore. Tell me what the director will see and which steps cost credits.
Run hs flow dev and give me the session ID and URL. Do not use --script, create a video project on my behalf, send messages or spend credits. Run the project checks in the matching hs flow shell <session-id>. Wait for me to finish testing, stop this dev session, then run hs flow pack. Report the changes, check results, warnings and any behavior still unverified. Do not upgrade or publish.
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
