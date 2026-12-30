![Huasheng CLI (hs) · Filming a squirrel in autumn](.github/assets/studio.webp)

<div align="center">

**Make videos and build Flows with hs.**

[Install](#install)　[Make a video](#make-a-video)　[Flow](#build-a-flow)　[简体中文](README.md)

</div>

**hs** is the command-line tool for [Huasheng](https://www.huasheng.cn), an AI video maker. Turn a script into a video, export an MP4 or build a reusable workflow called a **Flow**. Run hs in a terminal or [connect a coding assistant](docs/connect.en.md). You can also [make a video in your browser](https://www.huasheng.cn) without installing anything.

## Install

Install hs on the computer where you'll use it. If you have [npm](https://www.npmjs.com/package/@huasheng-labs/hs), run this in a terminal.

```sh
npm i -g @huasheng-labs/hs
```

<details>
<summary>Other options · macOS, Linux, Windows</summary>

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows PowerShell**

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

**Windows CMD**　Open a new CMD window after installation.

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

</details>

Open a new terminal and check the version. You can skip sign-in for now.

```sh
hs --version
```

When you see a version number, try the lookup below. For help, see the [installation guide](docs/install.en.md). Using DeepSeek Harness? [Add the Huasheng plugin](https://github.com/huasheng-labs/dsh-huasheng#安装) after installing hs.

<details>

<summary>Installed hs but get “command not found”?</summary>

If you used the official installer, try the default path.

**macOS / Linux**

```sh
~/.hs/bin/hs --version
```

**Windows**　Open a new PowerShell window and run this command.

```powershell
& "$HOME\.hs\bin\hs.exe" --version
```

If you see a version number, the CLI is installed. Replace `hs` in the examples with its full path or [check your PATH](docs/install.en.md#install). You may need to restart an assistant that was already open.

</details>

## Swap the penguins for a squirrel

[Watch the penguin short](https://www.huasheng.cn/studio/52). The number at the end of its URL is the Flow ID. Look up the workflow in your terminal. **This lookup needs no sign-in and uses no credits.**

```sh
hs flow show 52
```

Look for **万物定格动画** (stop-motion animation). The description lists paper, clay and felt. This command shows the workflow without creating a video.

<details>
<summary>Try a storyboard with a coding assistant</summary>

Send this to an assistant that can run commands on the same computer. It will draft the shots in chat.

```text
Run hs flow show 52.
If it fails, explain and stop.
Use the paper style to sketch
three shots in stop motion.
A squirrel hides a pine cone
but every tree looks alike.
Reply here with text only.
Don't create a project
or spend credits.
```

</details>

## What would you like to do next?

- **[Make the short](#make-a-video)** with an existing Flow or choose the shots yourself.
- **[Build your own Flow](#build-a-flow)** to keep the same approval steps for every episode.

## Make a video

Run the first command, approve the [sign-in](docs/install.en.md#sign-in) in your browser, then run the second command to check your account and credit balance.

```sh
hs auth login
hs account
```

Prefer chat? [Connect your assistant](docs/connect.en.md) and check that it can see your account.

To reuse the stop-motion style, [use an existing Flow](docs/videos/with-a-flow.en.md). To choose the shots and review a quote, [make a standard video step by step](docs/videos/standard.en.md).

<details>
<summary>Find a Flow in your terminal · No sign-in required</summary>

```sh
hs flow ls --search "定格"
hs flow show 52 --json
```

</details>

Flows spend credits as they run. For standard videos, `hs make` automatically approves production. [How credits work](docs/videos/credits.en.md)

<details>
<summary>Start production with an agent or in your terminal</summary>

After [connecting your agent](docs/connect.en.md), use this prompt to review the plan before deciding whether to spend credits.

```text
Create a standard video project
in Huasheng for this line.
“A squirrel hides a pine cone,
but every tree looks alike.”
Show me the project ID, plan
and any available quote.
Wait for approval to produce it.
Export an MP4. Report its path
and cost. Don't post it.
```

In your terminal, follow the [step-by-step guide](docs/videos/standard.en.md) to see a quote first. **Choose only one command below. Both send your script and may spend credits immediately.**

Standard video with automatic approval.

```sh
hs make --script "A squirrel hides a pine cone" --locale en-US --out ./out.mp4
```

Flow 52 from the sample has no standard storyboard quote.

```sh
hs make --flow 52 --script "A squirrel hides a pine cone" --locale en-US --out ./out.mp4
```

If the Flow asks a question, follow its instructions to reply, then resume with `hs make --pid <project-id>`. Avoid creating a duplicate project.

</details>

Use the original project ID to revise this episode. For the next one, reuse the approach and start a new project. [Edit standard clips](docs/videos/standard.en.md#edit-clips) · [Continue a Flow conversation](docs/videos/with-a-flow.en.md#the-conversation-loop) · [Export an MP4](docs/videos/export-and-publish.en.md)

## Build a Flow

For a science series, you might want three shots per episode and a chance to review them before narration. The [Flow tutorial](https://github.com/huasheng-labs/huasheng-flows/blob/main/README.en.md) walks you through building and testing that workflow.

Check the [system requirements](docs/flows.en.md#what-you-need). If you're starting from scratch, run these commands in a folder that doesn't already contain `science-video`. The first run downloads the local engine.

```sh
hs flow init science-video
cd science-video
```

Already in the project? Continue with [editing the director instructions](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md#edit-the-director-instructions). Run `hs flow dev` to try the change in Chrome. **Creating projects and chatting on the development page use credits.** Stop the preview with Ctrl-C. Run `hs flow pack` to check and package the project locally without publishing it.

[Debugging](docs/flows/debugging.en.md) · [Review and public release](docs/flows/publishing.en.md) · [Upgrade a project](docs/flows/upgrading.en.md) · [Flow guides and full examples](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.en.md)

## Documentation

Run `hs docs list` to browse local guides or `hs docs read flows` to read the Flow guide.

- **Create**　[First video](docs/videos/quickstart.en.md) · [Materials](docs/videos/materials.en.md) · [Build a Flow](docs/flows.en.md)
- **Reference**　[Overview](docs/overview.en.md) · [Commands](docs/reference/cli.en.md) · [Automation](docs/reference/machine-interface.en.md) · [Errors](docs/reference/errors.en.md)
- **Support**　[Upgrade hs](docs/upgrading.en.md) · [Releases](https://github.com/huasheng-labs/huasheng-cli/releases) · [Safety](#safety-boundaries) · [Feedback](#feedback)

## Safety boundaries

- By default the CLI and agents under the same user profile share credentials. `hs` never receives your Bilibili password. Keep passwords, cookies and callback URLs out of chat.
- Huasheng receives scripts, narration recordings and footage for production. Authorize only the files you choose. Changing narration or adding videos to the material library can also spend credits. For a local file, tell your agent to stop after export without posting.
- hs has no separate telemetry channel or background updater. It checks GitHub and npm for updates at most once an hour, sending only its version number. Set `HS_NO_UPDATE_CHECK=1` to disable the check.

[Sign-in, privacy and system requirements](docs/security.en.md) · [Credits](docs/videos/credits.en.md)

## License

This repository's documentation, installation scripts and AI client plugin configuration use the [MIT License](LICENSE). The `hs` program is free to download and use. Its source code is not published here. The tutorials, examples and components in [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows) also use the MIT License.

## Feedback

Found a bug or have a feature request? [Open an issue](https://github.com/huasheng-labs/huasheng-cli/issues).
