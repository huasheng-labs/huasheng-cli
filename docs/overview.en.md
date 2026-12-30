# What hs does

[hs](../README.en.md)　·　[简体中文](overview.md)

hs puts [Huasheng](https://www.huasheng.cn)'s video creation on the command line and inside AI
clients. You describe a video; Huasheng writes, storyboards, narrates, finds footage and renders it.
You can follow along step by step, or let one command run it to the end.

There are two ways to make a video, and one way to build the tools others make videos with.

## Two ways to make a video

| | Standard video | Flow video |
|---|---|---|
| **What makes it** | Huasheng's built-in editor | A Flow: a reusable video workflow someone published to Huasheng |
| **You give it** | A sentence, a script, or a narration recording | Whatever that Flow asks for: usually a script, sometimes files |
| **How you steer it** | Answer a few questions, read the storyboard and its price, confirm, then edit any clip | Talk to it: answer its questions and send messages, as on the website's Pro page |
| **Fine control** | Per clip: wording, voice, footage, motion graphics, style | Whatever the Flow offers; no storyboard or per-clip commands |
| **Price** | Quoted before you confirm the storyboard (`--estimate`) | Charged as the Flow works; depends on the platform tools it calls |
| **Start** | `hs make --script "..."` | `hs make --flow <id> --script "..."` |

### Which one to choose

- **You want a general video and control over each clip** → standard video.
- **A published Flow already makes the kind of video you want** (a style, a format, a series) → that Flow.
  Browse them with `hs flow ls`.
- **Want to review the price before production?** Follow the [step-by-step standard path](videos/standard.en.md). The one-command `make` path approves the storyboard for you.

**Delegate to AI**: if you are unsure, send this to an assistant connected to hs:

```text
I want to make a video: [kind of video and what it is for].
Help me decide between a standard Huasheng video
and a published Flow.
Run hs docs read overview first,
then use hs flow ls --search [keyword]
to look for a suitable Flow,
and tell me how each route works and how it is charged.
Only look: do not create a project or spend credits.
```

**Do it yourself**: decide with the three points above. To look for a Flow, run `hs flow ls --search <text>`, then read its description with `hs flow show <id>`.

Both paths let you export a video. For Bilibili, a standard video can be submitted with `hs publish --submit`; for a Flow video, run `hs publish` and finish on the upload page it returns.

## Building a Flow

A Flow is a program: its own agent, tools and editor integration, running on Huasheng. You write it
in TypeScript with the Flow SDK, run it locally with `hs flow dev`, and publish it with
`hs flow publish`. Once it is public, anyone can make videos with it; until then, a version that passed machine review is yours alone to try.

Build one when you make the same kind of video again and again, or want others to be able to.

## Three ways to use hs

**With an assistant:** [connect DeepSeek Harness, Codex or Claude Code](connect.en.md), then name the deliverable and the decision you want to keep. For one video, ask to see the storyboard and quote first. For a Flow, ask for a local preview where you can try a question. Review the finished cut in the first case; in the second, try a different input to see whether the workflow is reusable.

**In a terminal:** follow the commands in the tutorials yourself. **In a batch:** use `--json` and the [machine interface](reference/machine-interface.en.md) to handle questions, failures and resumes. All three use your Huasheng account; switching interfaces does not require creating a new project.

## Where to go next

| You want to | Read |
|---|---|
| Install hs and sign in | [Install](install.en.md) |
| Use hs from DeepSeek Harness, Claude, Codex, Cursor or another AI client | [Connect an AI client](connect.en.md) |
| Make your first video in one command | [Videos: quick start](videos/quickstart.en.md) |
| Make a standard video step by step | [Standard videos](videos/standard.en.md) |
| Make a video with a published Flow | [Videos with a Flow](videos/with-a-flow.en.md) |
| Build and publish your own Flow | [Develop a Flow with hs](flows.en.md) |
| Look up a command | [Command reference](reference/cli.en.md) |
