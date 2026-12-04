# Build your first Flow

[简体中文](quickstart.zh.md) · **English**

A Flow is a program: its own agent, tools and editor integration, running on Huasheng. This page gets
a starter running locally. Everything after that — the project layout, the SDK, publishing — is in
the pages linked at the bottom.

## What you need

- hs, installed and signed in ([install](../install.md))
- Desktop Google Chrome. Other browsers are not supported for local development.
- macOS 13 or later, or Windows x64 with WSL 2. Intel Macs are supported, but full local Flow
  development has not yet been verified on Intel hardware.

## Start it

In the directory where you want the source, run these commands. They work in the macOS terminal and
in Windows PowerShell.

```bash
hs version
hs auth login
hs flow init science-video
cd science-video
hs flow dev
```

`init` creates a narrated-video starter and installs its dependencies. `dev` stays in the foreground
and opens the Huasheng development page for a new project in Chrome. Allow local network access if
Chrome asks. hs opens Chrome with your default Chrome profile, never a Chrome that a test tool
started with its own profile; to use another window or profile, pass `--no-open` and open the printed
Web URL yourself.

Use this brief for the first run:

> Use this script exactly as written to make a landscape science short. Narrate it over footage, and
> let me confirm the storyboard first. The script: "When lightning strikes, light and sound set off
> together. Light travels faster, so we see the flash first and hear the thunder afterwards."

Confirm the storyboard card, wait for the narration and pictures, and play the result.

## What just happened

The first start downloads the local engine, several hundred MiB, and reuses it afterwards. Your code
stays in `science-video`; everything else hs creates goes under `~/.hs`. Creating and chatting in dev
spends your account's credits.

`dev` does not watch files. It runs the `build` from `flow.pack.json` once, freezes a copy of the
plugin and runs that copy. After changing source, stop dev with Ctrl-C and start it again.

## Where to go next

| You want to | Read |
|---|---|
| Understand the project layout and what each file does | [The project](project.md) |
| Show progress, subtitles and the result in the web page | [Project snapshot](snapshot.md) |
| Add tools the agent can call | [Tools](tools.md) |
| Find out why something failed | [Debugging](debugging.md) |
| Publish the Flow so others can use it | [Publishing](publishing.md) |
| Look up an SDK type or field | [SDK reference](reference/sdk.md) |
