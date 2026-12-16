![Huasheng CLI (hs) · Filming a squirrel in autumn](.github/assets/studio.webp)

<div align="center">

Make videos and build Flows with **hs**.

**[Install](#install)** · [Video](#make-a-video) · [Flow](#build-a-flow) · [Commands](docs/reference/cli.en.md) · [中文](README.md)

</div>

Watch [two penguins in stop motion](https://www.huasheng.cn/studio/52) on your phone, or [make a video on the web](https://www.huasheng.cn) without installing anything.

## Install

Using **DeepSeek Harness**? The [Huasheng plugin](https://github.com/huasheng-labs/dsh-huasheng#安装) includes hs.

In **Codex, Claude Code or Cursor**, send this to an assistant that can run commands on your computer. If yours can only chat, open “Install manually” below.

```text
Set up the Huasheng CLI (hs).
If missing, use my OS's
installer from GitHub repo
huasheng-labs/huasheng-cli.

Run hs --version and report
the version. No sign-in,
new projects or credit use.
```

<details>
<summary>Install manually · OS or npm</summary>

Run one of these commands in a terminal on your computer.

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

**[npm](https://www.npmjs.com/package/@huasheng-labs/hs)**

```sh
npm install -g @huasheng-labs/hs
```

Check the version in the same terminal.

```sh
hs --version
```

[Full installation guide](docs/install.en.md)

</details>

**If you see `hs` and a version number, you're ready.** You can skip the installer's sign-in suggestion. The next exercise requires no account or credits.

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

Ask your assistant to look up the workflow (Flow) behind [the sample](https://www.huasheng.cn/studio/52), then draft a storyboard using one of its materials.

```text
Run hs flow show 52.
If it fails, explain and stop.
Report the Flow's name and
materials. Draft three shots
in paper stop motion.
A squirrel hides a pine cone
but every tree looks alike.
No uploads, new projects
or credit use.
```

If you're working in a terminal, look up the Flow yourself.

```sh
hs flow show 52
```

Look for **万物定格动画** in the output. The description mentions paper, clay and felt. The assistant drafts the storyboard. No video has been generated yet.

## What would you like to do next?

- **[Make the short](#make-a-video)** with an existing Flow or choose the shots yourself.
- **[Build your own Flow](#build-a-flow)** to keep the same approval steps for every episode.

## Make a video

[Sign in to Huasheng](docs/install.en.md#sign-in) when you're ready to produce a video. To call Huasheng tools from chat, [connect your assistant](docs/connect.en.md).

<details>
<summary>Sign in and check the connection with an assistant or in a terminal</summary>

```text
Run hs auth login and give me
the sign-in link. Wait for me
to approve it, then check my
balance with hs account.
Run hs docs read connect and
follow the instructions for
this client. Tell me if I
need a new session.
No projects or credit use.
```

In a terminal, run the following commands. Approve sign-in yourself on Bilibili's page in your browser.

```sh
hs auth login
hs account
```

Seeing your balance confirms that you're signed in. After connecting your assistant, start a new chat and [check the connection](docs/connect.en.md#check-the-connection).

</details>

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
Create a standard Huasheng project
from my script. Show the project ID,
the plan and any available quote.
Wait for my approval to produce it.
Export an MP4 and report its path
and verified cost. Don't post it.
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

If you want to approve every script before recording, make that a rule in your Flow.

[Follow the first tutorial](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md) · [Look up hs development commands](docs/flows.en.md)

```text
Design a Huasheng Flow called
“Animal Theater”.
Write three shots per topic.
Keep any final script intact,
including punctuation.
Wait for my shot approval
before recording narration.
Draft a penguin episode and
a squirrel episode. Also try
a two-sentence final script.
Drafts only. No new projects
or credit use.
```

When you're ready, check the [system requirements](docs/flows.en.md#what-you-need). The first run downloads a local engine. Choose a writable directory and ask your agent to build the Flow or run the commands yourself.

<details>
<summary>Ask your agent to build and check the Flow</summary>

```text
Build the Huasheng Flow we planned.
Run hs docs read flows first.
Run hs flow init animal-stories.
Stop if that directory exists.
Adapt the starter using its pinned SDK.
Run hs flow dev and send me the URL.
Don't use --script, act on the page
or spend credits for me.
After I test, run the project checks
and stop this preview.
Run hs flow pack. Report paths,
check results and untested behavior.
Don't publish.
```

</details>

<details>
<summary>Start from the template yourself</summary>

```sh
hs flow init animal-stories
cd animal-stories
```

Edit the director instructions, sign in and run `hs flow dev` to preview. Stop the preview and run `hs flow pack` to check the file list and warnings. Packing leaves the Flow unpublished.

</details>

**Creating projects and chatting on the development page spend credits.** When you're ready to test, open this session's URL in Chrome. Try another topic, then check that your final script stays intact.

[Debugging](docs/flows/debugging.en.md) · [Review and public release](docs/flows/publishing.en.md) · [Upgrade a project](docs/flows/upgrading.en.md) · [Flow guides and full examples](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/README.en.md)

## Documentation

Run `hs docs list` locally. For videos, read [`videos/quickstart`](docs/videos/quickstart.en.md). For Flow development, read `flows` with `hs docs read flows`.

[Overview](docs/overview.en.md) · [Materials](docs/videos/materials.en.md) · [Upgrade hs](docs/upgrading.en.md) · [Automation](docs/reference/machine-interface.en.md) · [Error codes](docs/reference/errors.en.md) · [Safety](#safety-boundaries) · [Releases](https://github.com/huasheng-labs/huasheng-cli/releases) · [Feedback](#feedback)

## Safety boundaries

- By default the CLI and agents under the same user profile share credentials. `hs` never receives your Bilibili password. Keep passwords, cookies and callback URLs out of chat.
- Huasheng receives scripts, narration recordings and footage for production. Authorize only the files you choose. Changing narration or adding videos to the material library can also spend credits. For a local file, tell your agent to stop after export without posting.
- hs has no separate telemetry channel or background updater. It checks GitHub and npm for updates at most once an hour, sending only its version number. Set `HS_NO_UPDATE_CHECK=1` to disable the check.

[Sign-in, privacy and system requirements](docs/security.en.md) · [Credits](docs/videos/credits.en.md)

## License

This repository's documentation, installation scripts and AI client plugin configuration use the [MIT License](LICENSE). The `hs` program is free to download and use. Its source code is not published here. The tutorials, examples and components in [huasheng-flows](https://github.com/huasheng-labs/huasheng-flows) also use the MIT License.

## Feedback

Found a bug or have a feature request? [Open an issue](https://github.com/huasheng-labs/huasheng-cli/issues).
