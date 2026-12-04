# Make a standard video step by step

[简体中文](standard.md) · **English**

The standard editor gives you a storyboard to review before anything is charged, then lets you
edit each clip. This page walks through every step, from an idea to a finished video.

## Direct the cut, not the commands

> “Make a vertical West Lake walking guide for first-time visitors. Use three scenes: lake, causeway, bridge. Keep place names on screen long enough to read. Bring me the storyboard and estimate; don’t start production yet.”

Ask the assistant to show each scene beside its proposed narration. Check that the second scene actually explains where to walk. Approve production only when the plan and its quoted price work for you. After production, try a targeted revision: “The second shot is a skyline. Show me two causeway shots from the available candidates, but keep the narration.” Pick by what the image shows, not just its label. Have the assistant apply your choice and export the revised cut; a new voice or paid generation is a separate decision.

## Create the project

```bash
hs project create --script "Three little-known facts about Hangzhou's West Lake"
hs use 123456789012345
```

Give it one sentence and it asks you a few questions. Give it a full script and it plans
directly. `hs use` remembers the project id so you can drop `--pid` from later commands.

```bash
hs project create --audio ./narration.m4a    # your recording is the narration
```

## Answer questions

```bash
hs wait
hs chat answer "Keep it light and fast"
```

`hs wait` returns when Huasheng needs you: a question, the storyboard, completion, or a failure.
Answer every question in the batch with one `hs chat answer` call, then wait again.

## Read the plan and its price

```bash
hs plan confirm --estimate
```

This shows the available plan and its production estimate without approving anything. If it shows only a production brief, the detailed storyboard is not available yet. Ask for a change before approval if needed; review the updated plan and estimate before deciding.

## Approve the plan

```bash
hs plan confirm
```

**This spends credits and cannot be undone.** It starts production. The amount shown at approval is an estimate. First production is charged by actual use and never exceeds the estimate.

## Follow production

```bash
hs wait
```

Huasheng renders clip by clip. Wait until it finishes, or edit clips that are already done.

## Edit clips

```bash
hs clip ls
hs clip show 3
hs clip edit 3 --text "New narration for this clip"
```

Reword the narration, split or merge clips. Whether the voice and footage update automatically
depends on the video's `auto-dub` and `sync` settings (`hs style`).

```bash
hs clip candidates 3
hs clip pick 3 --candidate 2
```

Swap the footage for one clip. `candidates` shows other options; `pick` applies one of them.

```bash
hs clip pick 3 --file ./my-footage.mp4
```

Use your own footage for a clip instead. Free.

## Set the look and sound

```bash
hs style
hs style aspect 9:16
hs style voice 磁性男音
hs style bgm off
```

Aspect ratio, voice, pace, subtitles and music. Changing the voice after production re-records
every clip and costs credits per character; `hs style voice <id> --estimate` quotes it first.

## Motion graphics

```bash
hs mg ls
hs mg show 12345
hs mg hide 12345
```

List, show or hide animations. `hs mg add --clip 3 "a bar chart"` and `hs mg edit 12345 "make
the title larger"` ask Huasheng to add or change one; they are requests in the conversation, so
follow them with `hs wait`.

## Undo and history

```bash
hs history ls
hs history undo
hs history goto 2
```

`undo` and `redo` step through individual edits. `goto` jumps to just after one of your
instructions. Checkpoints appear once the video has been produced.

## Project states

| State | What it means | What to do |
|---|---|---|
| `QUEUED` | Waiting in line | `hs fast on --estimate` shows priority cost; `hs fast on` takes it |
| `PLANNING` | Huasheng is thinking or working | Wait |
| `PAUSED` | It asked you something | `hs chat answer "…"` |
| `PLAN_READY` | Storyboard ready; nothing charged yet | `hs plan confirm --estimate`, then `hs plan confirm` |
| `PRODUCING` | Rendering clip by clip | Wait, or edit clips already done |
| `READY` | Finished | `hs export` or `hs publish` |
| `FAILED` | Something went wrong | `hs project show` explains why in `reason` |
| `UNSUPPORTED` | The video was not made with Huasheng's AI workflow, or hs cannot tell what it is | Open it on the Huasheng website; if hs cannot tell, update hs |

`hs wait` stops at `PAUSED`, `PLAN_READY`, `READY`, and `FAILED`.

## Where to go next

| You want to | Read |
|---|---|
| Make a video with a published Flow | [Videos with a Flow](with-a-flow.en.md) |
| Upload your own footage | [Materials](materials.en.md) |
| Download or publish the video | [Export and publish](export-and-publish.en.md) |
| Know what costs credits | [Credits](credits.en.md) |
| Make a video in one command | [Quick start](quickstart.en.md) |
