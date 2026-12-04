<div align="center">

# hs · Huasheng CLI

**From one sentence to a finished, publishable video**

[![Release](https://img.shields.io/github/v/release/huasheng-labs/huasheng-cli?style=flat-square&color=00a1d6)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey?style=flat-square)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)

[简体中文](README.md) · **English**

</div>

---

Use [Huasheng](https://www.huasheng.cn) in **Codex, Claude Code, or your terminal** to make a video, or build a reusable Flow that makes videos for others.

| What do you want to deliver? | Do it yourself | Delegate to AI |
|---|---|---|
| An MP4 | [Make a video step by step](docs/videos/standard.en.md): review the storyboard, choose footage, approve and export | [Delegate a video](docs/videos/quickstart.en.md): give the audience, script and boundaries; ask for the finished cut |
| A reusable Flow | [Start with a template](docs/flows/quickstart.en.md): edit the director instructions, preview locally and check the package | [Delegate development](docs/flows/quickstart.en.md#give-your-coding-agent-a-brief): specify inputs and outputs and ask for a project you can test |

Both routes use the same hs. [Install and sign in](docs/install.en.md) to work directly; [connect Codex or Claude Code](docs/connect.en.md) only if you want an assistant to act for you.

## Install

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
hs auth login
```

**Windows**, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
hs auth login
```

**With npm:**

```bash
npm install -g @huasheng-labs/hs
hs auth login
```

[Full install guide](docs/install.en.md) · [Connect an AI client](docs/connect.en.md)

## Make a video

One command makes a finished video:

```bash
hs make --script "Three little-known facts about Hangzhou's West Lake" --out ./out.mp4
```

On a standard video this shortcut approves the storyboard and spends credits. To see the quote first, follow [Make a standard video step by step](docs/videos/standard.en.md): select the new project, answer any questions, and confirm only when the storyboard is ready. Export when the project reaches `READY`.

If a published Flow makes the kind of video you want, name it:

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

[Video quick start](docs/videos/quickstart.en.md) · [What is hs?](docs/overview.en.md)

## Build a Flow

A Flow is a reusable video workflow: its own agent, tools and editor integration, running on
Huasheng. Build one when you make the same kind of video again and again, or want others to be able
to.

```bash
hs flow init my-flow
cd my-flow
hs flow dev
```

[Flow quick start](docs/flows/quickstart.en.md)

## Documentation

| You want to | Read |
|---|---|
| Install hs and sign in | [Install](docs/install.en.md) |
| Use hs from Claude, Codex, Cursor or another AI client | [Connect an AI client](docs/connect.en.md) |
| Make your first video | [Videos: quick start](docs/videos/quickstart.en.md) |
| Build and publish a Flow | [Flows: quick start](docs/flows/quickstart.en.md) |
| Choose between standard video and Flow | [What is hs?](docs/overview.en.md) |
| Look up a command | [Command reference](docs/reference/cli.en.md) |
| Upgrade hs, the plugin or a Flow project | [Upgrading](docs/upgrading.en.md) |

## Safety boundaries

- The CLI and every AI client share one local credential; `hs` never receives your Bilibili password.
- Approving a standard storyboard spends credits. Changing the voice after production or adding a video to the material library can also cost credits. Exporting an MP4 is not the same as posting to Bilibili: ask the assistant to stop after export unless you want to submit it.
- Scripts, narration recordings, and footage are uploaded to Huasheng for video creation; there is no
  separate telemetry channel or background updater. The only other connection is an hourly check of the
  latest release number on GitHub and npm, which sends nothing but the hs version and can be turned off
  with `HS_NO_UPDATE_CHECK=1`.

[Sign-in, privacy and system requirements](docs/security.en.md) · [Credits](docs/videos/credits.en.md)

## Feedback

Found a bug or have a feature request? [Open an
issue](https://github.com/huasheng-labs/huasheng-cli/issues).
