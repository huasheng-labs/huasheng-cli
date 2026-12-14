# Develop a Flow with hs

[简体中文](flows.md) · **English**

A Flow is a reusable video creation program: its own agent, tools and editor integration, available to others on Huasheng once published. hs runs, packs, publishes and upgrades Flows on your computer. How to design and write a Flow is covered in the huasheng-flows repository.

> **Tutorials, SDK specifications, examples and components live in [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows):**
>
> - [Build your first Flow](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/quickstart.en.md): start with a template, or [give your coding agent a brief](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/quickstart.en.md#give-your-coding-agent-a-brief)
> - [Development guides](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.en.md): project layout, snapshots, tools, cards, debugging, publishing and upgrading
> - [SDK reference](https://github.com/huasheng-labs/huasheng-flows/blob/main/reference/README.en.md): specifications and type declarations for each SDK version
> - Example Flows: [tier-list ranking video](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/tier-list), [news brief](https://github.com/huasheng-labs/huasheng-flows/tree/main/examples/news-brief)
> - Shared components: [voice-picker](https://github.com/huasheng-labs/huasheng-flows/tree/main/packages/voice-picker)

## What you need

- hs, installed and signed in ([install](install.en.md))
- Desktop Google Chrome. Other browsers are not supported for local development.
- macOS 13 or later, or Windows x64 with WSL 2. Intel Macs are supported, but full local Flow
  development has not yet been verified on Intel hardware.

The first start downloads a reusable local engine (several hundred MiB). Source stays in your project directory; hs keeps its own data under `~/.hs`.

## Commands during development

| Step | Command | What it does |
|---|---|---|
| Create | `hs flow init <directory>` | Creates a narrated-video starter and installs its dependencies |
| Try | `hs flow dev` | Runs in the foreground, opens the Huasheng development page and prints the session ID, Web URL and shell command; creating projects and chatting in dev spends credits |
| Check | `hs flow shell <session-id>` | Opens a shell in the running dev session to run the project's own checks; dev runs a frozen copy, so restart it after editing the source |
| Pack | `hs flow pack` | After you stop dev, builds and validates the package and lists its files; packing does not publish |
| Publish | `hs flow publish` | Submits a new version for review; `--resume` follows the review, `--auto-release` goes public as soon as it passes, `hs flow release <id>` makes the new version public once it passed review. Once the new version passes machine review, the author can already create projects with it (`hs make --flow <id> --new-version`). See [Publishing](flows/publishing.en.md) |
| Upgrade | `hs flow upgrade --check` | Compares the project's pinned SDK and Runtime with the versions your hs recommends; only without `--check` does it update, see [Upgrading a Flow project](flows/upgrading.en.md) |

See the [command reference](reference/cli.en.md#flows) for every option. Publishing, remote edits and deleting a Flow are public or irreversible; give separate approval before a coding agent runs them.

## How to do each step

Each step below has a message for a coding assistant and the commands to run yourself. An assistant that is unsure can read this page with `hs docs read flows`.

### Create and try

**Delegate to AI**: in the directory where you want the project, send this to a coding assistant connected to hs:

```text
I want to build a Huasheng Flow: [what video it makes, what input users give, what it returns]. Run hs docs read flows first. Create the project with hs flow init, start it locally with hs flow dev and give me the session ID and web address. Creating projects and chatting on the development page spends credits, so ask me before trying it. Do not publish.
```

**Do it yourself**:

```bash
hs flow init my-flow
cd my-flow
hs flow dev
```

`hs flow dev` runs in the foreground and prints the session ID, Web URL and shell command. Stop and restart dev after editing the source.

### Check and pack

**Delegate to AI**: send this to the coding assistant:

```text
Check the Flow in [project path]. While dev is running, use hs flow shell [session ID] to run the project's own checks. Then stop dev, run hs flow pack, and show me the package's file list and every warning. Pack only; do not publish.
```

**Do it yourself**:

```bash
hs flow shell <session-id>
hs flow pack
```

### Publish

**Delegate to AI**: send this to the coding assistant:

```text
Publish a new version of the Flow in [project path], without making it public automatically: run hs docs read flows/publishing first, then publish with hs flow publish and without --auto-release. Tell me the Flow ID, version number and stage. Always ask me before making it public to everyone.
```

**Do it yourself**: see [Publishing](flows/publishing.en.md).

### Upgrade

**Delegate to AI**: send this to the coding assistant:

```text
In [project path], run hs flow upgrade --check and tell me the project's pinned SDK and Runtime versions, the recommended versions and any changes that may need code edits. Only check; do not change the project. Upgrade only after I agree.
```

**Do it yourself**: see [Upgrading a Flow project](flows/upgrading.en.md).
