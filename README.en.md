<div align="center">

<img src=".github/assets/banner.en.png" alt="Huasheng CLI" width="100%">

<p></p>

[![npm](https://img.shields.io/npm/v/@huasheng-labs/hs?style=flat-square&logo=npm&color=00a1d6)](https://www.npmjs.com/package/@huasheng-labs/hs)
[![Release](https://img.shields.io/github/v/release/huasheng-labs/huasheng-cli?style=flat-square&color=00a1d6)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![Platform](https://img.shields.io/badge/platform-macOS%20%7C%20Linux%20%7C%20Windows-lightgrey?style=flat-square)](https://github.com/huasheng-labs/huasheng-cli/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[简体中文](README.md) · **English**

</div>

---

Use [Huasheng](https://www.huasheng.cn) in **DeepSeek Harness, Codex, Claude Code, or your terminal** to make a video, or build a reusable Flow that makes videos for others.

| What do you want to deliver? | Do it yourself | Delegate to AI |
|---|---|---|
| An MP4 | [Make a video step by step](docs/videos/standard.en.md): review the storyboard, choose footage, approve and export | [Delegate a video](docs/videos/quickstart.en.md): give the audience, script and boundaries; ask for the finished cut |
| A reusable Flow | [Start with a template](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md): edit the director instructions, preview locally and check the package | [Delegate development](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md): specify inputs and outputs and ask for a project you can test |

Both routes use the same hs. [Install and sign in](docs/install.en.md) to work directly; [connect DeepSeek Harness, Codex or Claude Code](docs/connect.en.md) only if you want an assistant to act for you.

## Install

**Delegate to AI**: send this to your AI assistant (DeepSeek Harness, Codex, Claude Code, Cursor or another):

```text
Please install the Huasheng CLI (hs) and connect it to yourself. Run the command for this system:

macOS / Linux: curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
Windows PowerShell: irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
Windows CMD: powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"

Then run hs docs read connect and follow it to connect hs to the client you are running in (DeepSeek Harness, Claude Code, Codex and others); tell me if I need to start a new session. Next run hs auth login and give me the sign-in address so I can approve it in my browser. Finally run hs account to check my account and credit balance. Do not create any video or spend credits in this step.
```

You approve the sign-in yourself on Bilibili's page in your browser; the assistant only hands you the address.

**Do it yourself**:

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

**Windows**, in CMD (open a new CMD window afterwards to run `hs auth login`):

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

To install with npm (`npm install -g @huasheng-labs/hs`) or another way, see the [full install guide](docs/install.en.md), which also covers [connecting an AI client](docs/connect.en.md).

## Make a video

**Delegate to AI**: send this to an assistant connected to hs:

```text
Make a standard Huasheng video from this script: [your script]. If you are unsure of the steps, run hs docs read videos/standard first. Draft the storyboard and show me the plan and its quote; wait for my approval before production. When it is done, export the MP4 and give me the file path, project ID and actual cost. Do not post it.
```

**Do it yourself**: one command makes a finished video:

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

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Build a Huasheng Flow here. Users provide [input] and get [output]. Wait for confirmation at [step]. Run hs docs read flows first. Create the Flow with hs flow init science-video and stop if that directory exists. Adapt the starter and check the pinned SDK before using its APIs. Run hs flow dev and give me the URL. Do not add --script, interact with the page or spend credits for me. Once I finish testing, run the project checks, stop this dev session and run hs flow pack. Return the project path, check results and anything still unverified. Do not publish.
```

**Do it yourself**　Start in a directory with no existing `science-video` subdirectory. Creating projects and chatting on the development page spend credits.

```bash
hs flow init science-video
cd science-video
hs flow dev
```

[Develop a Flow with hs](docs/flows.en.md) · [Flow development guides (huasheng-flows)](https://github.com/huasheng-labs/huasheng-flows)

## Documentation

| You want to | Read |
|---|---|
| Install hs and sign in | [Install](docs/install.en.md) |
| Use hs from DeepSeek Harness, Claude, Codex, Cursor or another AI client | [Connect an AI client](docs/connect.en.md) |
| Make your first video | [Videos: quick start](docs/videos/quickstart.en.md) |
| Build and publish a Flow | [Develop a Flow with hs](docs/flows.en.md) |
| Learn to write a Flow: tutorials, SDK specifications, examples and components | [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows) |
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

## License

The documentation, install scripts and AI-client plugin configuration in this repository are released under the [MIT License](LICENSE). The `hs` program is free to download and use; its source code is not published here. The tutorials, examples and components for building Flows are in [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows), also under MIT.

## Feedback

Found a bug or have a feature request? [Open an
issue](https://github.com/huasheng-labs/huasheng-cli/issues).
