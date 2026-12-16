# Huasheng CLI (hs)

Turn a script into a video or turn your way of making videos into a reusable Flow. Work in your terminal or ask an agent to run hs for you.

**[Make a video](#make-a-video)** · **[Build a Flow](#build-a-flow)** · [All commands](docs/reference/cli.en.md) · [简体中文](README.md)

New here? [Install and sign in](docs/install.en.md) · [Connect your agent](docs/connect.en.md) · [Watch a sample](https://www.huasheng.cn/studio/52)

## Make a video

To choose shots and see a quote before approving production, [make a standard video step by step](docs/videos/standard.en.md). To try a new character in a style you like, [use an existing Flow](docs/videos/with-a-flow.en.md).

Ask your agent for a draft storyboard and a list of anything still missing.

```text
Plan a Huasheng stop-motion short
about a squirrel hiding a pine cone.
Draft three shots first.
Help me choose standard or a Flow.
Check Flow 52. Flag any unknowns.
Don't upload, create a project
or spend credits.
```

If hs is installed, look up the Flow yourself. **No sign-in required.**

```sh
hs flow ls --search "定格"
hs flow show 52 --json
```

Flows spend credits as they run. For standard videos, `hs make` automatically approves production. Read [how credits work](docs/videos/credits.en.md) first.

Use the original project ID to revise this episode. For the next one, reuse the approach and start a new project. [Edit standard clips](docs/videos/standard.en.md#edit-clips) · [Continue a Flow conversation](docs/videos/with-a-flow.en.md#the-conversation-loop) · [Export an MP4](docs/videos/export-and-publish.en.md)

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

## Build a Flow

Start with an idea for a series. [Follow the first tutorial](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/tutorials/quickstart.en.md) · [Look up hs development commands](docs/flows.en.md)

```text
Design a Huasheng Flow called
“Animal Theater”.
Given a topic, write three shots.
Given a final script, keep every
word and punctuation mark.
Wait for me to review the shots
before recording any narration.
Draft a penguin episode and
a squirrel episode. Also try
a two-sentence final script.
Drafts only. Don't create a project
or spend credits.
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

## Install

The [DeepSeek Harness plugin](https://github.com/huasheng-labs/dsh-huasheng#安装) includes hs. In Codex, Claude Code or Cursor, send this to an agent that can run local commands.

```text
Check for the Huasheng CLI (hs).
Install it only if missing.
Follow the official guide for my OS.
https://github.com/huasheng-labs/huasheng-cli/blob/main/docs/install.en.md
Run hs docs read connect and
connect hs to this client.
Tell me if I need a new session.
Run hs auth login and send me
the sign-in link. Once I approve,
check my balance with hs account.
Don't create projects or spend credits.
```

Approve sign-in yourself on Bilibili's page in your browser. In a new session, [check the connection](docs/connect.en.md#check-the-connection).

<details>
<summary>Install yourself · Choose one method for your system</summary>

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

Sign in and check your account and credit balance.

```sh
hs auth login
hs account
```

</details>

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
