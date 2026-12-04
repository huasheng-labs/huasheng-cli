# Build your first Flow

[简体中文](quickstart.md) · **English**

A Flow is a program: its own agent, tools and editor integration, running on Huasheng. This page gets
a starter running locally. Everything after that — the project layout, the SDK, publishing — is in
the pages linked at the bottom.

**Hands-on:** create the starter, put the three-sentence, three-shot, approval-before-narration rule in the active director instructions, then follow the preview and packaging checks below. No coding assistant is required.

**Delegate the whole build:** [connect your assistant](../connect.en.md), choose a writable workspace and say: “Create `science-video` here; if it already exists, inspect it without overwriting it. Adapt the starter to the science brief below, type-check and pack it. Return the project path, check results and preview instructions. Don't spend credits on a trial run or publish without my approval.” Include the development brief below. You don't need to run the initialization commands first.

## What you need

- hs, installed and signed in ([install](../install.en.md))
- Desktop Google Chrome. Other browsers are not supported for local development.
- macOS 13 or later, or Windows x64 with WSL 2. Intel Macs are supported, but full local Flow
  development has not yet been verified on Intel hardware.

## Create the starter

In the macOS terminal or Windows PowerShell, go to the directory where you want the source:

```bash
hs version
hs auth login
hs flow init science-video
cd science-video
```

`init` creates a narrated-video starter and installs its dependencies. Preview it unchanged, edit it by hand, or try the following change with a coding agent.

## Give your coding agent a brief

Open `science-video` in your coding agent. Paste this there, **not** into the Huasheng video chat:

```text
Adapt this starter for short science explainers. When I give you a science question and ask you to write the script, draft exactly three sentences: an observation, its explanation, and an everyday example. Put each sentence in its own shot on the storyboard card. If I supply a finished script instead, keep it verbatim. Wait for approval before producing audio or pictures.

Read settings.json and edit the active director instructions in both languages. Reuse the existing card and tools. For SDK questions check flow.runtime.json and the docs and type declarations under node_modules/huasheng-flow-sdk/, not a newer version online. Show me the files you changed and how to check the result. Do not start a paid run, upgrade, or publish.
```

Editing by hand? Make the same instruction change in `agents/director.md`. No new tool or dependency is needed.

## Try the Flow in a local dev preview

From the starter directory, run:

```bash
hs flow dev
```

`dev` stays in the foreground and opens the Huasheng development page for a new project in your default Chrome profile. Allow local network access if Chrome asks. To use another profile, pass `--no-open` and open the printed Web URL yourself. Creating a project and chatting in dev spends account credits; use a short script.

Now give the **Flow running on the page** a video brief:

```text
Why do we see lightning before we hear thunder? Write the script for a short landscape video and let me approve it before production.
```

With the change above, look for **three shots** on the card. Read them in order: what we observe, why it happens, and an everyday example. The Flow should wait here, without starting narration. If you choose to continue, approve the card: pending shots should appear in the editor, then fill with narration and pictures. Play the result and check the narration against the approved draft.

## Check your changes

While dev is running, copy its printed `hs flow shell <session-id>` command into another terminal and run `bun run typecheck` in that shell. Edit the source on your computer, not in the shell. `dev` builds once and runs a frozen copy: after an edit, stop it with Ctrl-C and restart it before testing the new behavior.

When finished, stop dev and run `hs flow pack` in the source directory. Inspect the file list and any findings. Packaging does not publish the Flow or prove that its storyboard works.

The first start downloads a reusable local engine (several hundred MiB). Source stays in `science-video`; hs keeps its own data under `~/.hs`.

## Where to go next

| You want to | Read |
|---|---|
| Understand the project layout and what each file does | [The project](project.en.md) |
| Show progress, subtitles and the result in the web page | [Project snapshot](snapshot.en.md) |
| Add tools the agent can call | [Tools](tools.en.md) |
| Find out why something failed | [Debugging](debugging.en.md) |
| Publish the Flow so others can use it | [Publishing](publishing.en.md) |
| Look up an SDK type or field | [SDK reference](reference/sdk.en.md) |
