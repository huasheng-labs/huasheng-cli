# Make a video with a Flow

[简体中文](with-a-flow.zh.md) · **English**

A published Flow is a reusable video workflow: its own agent and tools, running on Huasheng. A
Flow video works like the website's Pro page, a conversation rather than a storyboard.

## Browse and start

```bash
hs flow ls
hs flow show 123
hs project create --flow 123 --script "A short video about space"
```

`hs flow ls` browses the published library; `--search <text>` narrows it. `hs flow show <id>`
displays a Flow's public details. Neither needs sign-in. A project keeps its Flow;
`hs make --pid <pid>` cannot change it.

## The conversation loop

```bash
hs wait
hs chat answer "in my own words" --raw
hs task ls
```

A Flow video has no storyboard, no quote, and no plan confirmation. `hs wait` returns when the
Flow asks a question; `hs chat answer` answers all of them in one call. `hs chat send` gives a
direction at any time. `hs task ls` shows the reply in progress (`run:<run_id>`) and any
background tasks (`flow:<task_id>`) it started.

```bash
hs chat send --attach ./notes.pdf "use these facts"
hs task wait flow:<task_id>
```

Answer with `hs chat send` when there is no open question, or when the Flow ended its round on
one of its own cards.

## Attachments

On a Flow video, `--material` / `--folder` (up to 100 files at create) and `--attach` (up to 100
per message) are uploaded with the message as on the website, up to 2 GB each. Nothing is added
to your material library and nothing is billed for reading it. Files sent with the first message
all go up as files; later, on `hs chat send` and `hs chat answer`, images the Flow can look at
(PNG, JPEG, WebP up to 5 MB) go up as pictures and everything else as a file.

## What a Flow video does not have

- No storyboard, quote or `hs plan confirm`.
- No per-clip commands: `hs plan`, `hs clip`, `hs mg`, `hs style`, `hs history` and
  `hs video generate` refuse with `STANDARD_PROJECT_ONLY` before changing anything. So does
  `hs fast`: there is no priority to switch.
- `hs publish --submit` and `--ai-label` are refused; `hs publish` hands back the Bilibili
  upload page.
- In `--json`, the status carries `session` instead of `has_plan`, `is_fast`,
  `fast_upgrade_point` and `quota_exceeded`.

## Background work and the queue

A reply can start background tasks that keep running after it; the video stays `PRODUCING`
until they finish.

```bash
hs task ls
hs task stop flow:<task_id>
hs chat queue
hs chat queue <item_id> --remove
```

Messages sent while the Flow is busy wait in the session queue. `hs chat queue` lists them,
each with its `item_id`; `--remove` withdraws one, `--text` rewords one, `--steer` hands one to
the reply in progress.

## One command

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` creates the video and follows production for you, but it never answers a Flow's own
questions or cards. When the Flow asks something, `make` stops with `FLOW_INPUT_REQUIRED`, lists
the questions and prints the command that answers them: `hs chat answer` for a question,
`hs chat send` for a card. Run that, then continue with the `hs make --pid <pid>` command it
prints; that one finishes the video and downloads it.

## Where to go next

| You want to | Read |
|---|---|
| Control the storyboard and each clip | [Standard videos](standard.md) |
| Download or publish the finished video | [Export and publish](export-and-publish.md) |
| Upload your own footage as attachments | [Materials](materials.md) |
| Build and publish your own Flow | [Flows: quick start](../flows/quickstart.md) |
| Know what costs credits | [Credits](credits.md) |
