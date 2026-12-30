# Make a standard video step by step

[Video guide](quickstart.en.md)　·　[简体中文](standard.md)

The standard editor gives you a storyboard to review before anything is charged, then lets you
edit each clip. This page walks through every step, from an idea to a finished video. Each step has a message you can send to an assistant and the commands to run yourself. An assistant that is unsure what to do can read this page with `hs docs read videos/standard`.

## Direct the cut, not the commands

**Delegate to AI**: send this to an assistant connected to hs:

```text
Make a vertical West Lake walking guide for first-time visitors.
Use three scenes: lake, causeway, bridge.
Keep place names on screen long enough to read.
Bring me the storyboard and estimate; don't start production yet.
```

Ask the assistant to show each scene beside its proposed narration. Check that the second scene actually explains where to walk. Approve production only when the plan and its quoted price work for you. After production, try a targeted revision: “The second shot is a skyline. Show me two causeway shots from the available candidates, but keep the narration.” Pick by what the image shows, not just its label. Have the assistant apply your choice and export the revised cut; a new voice or paid generation is a separate decision.

**Do it yourself**: follow the commands in the sections below.

## Create the project

**Delegate to AI**: send this to an assistant connected to hs:

```text
Make a standard Huasheng video from this script:
[your script or a one-sentence brief].
If you are unsure of the steps,
run hs docs read videos/standard first.
Create the project, tell me its project ID
and wait for the storyboard.
Draft only: do not approve the plan (approval spends credits).
```

**Do it yourself**:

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Project [project ID] is asking questions.
List the questions and options for me as they are.
After I answer, use hs chat answer to answer
the whole batch in one call, then wait for the next step.
You may answer what my brief already covers,
but tell me what you answered.
```

**Do it yourself**:

```bash
hs wait
hs chat answer "Keep it light and fast"
```

`hs wait` returns when Huasheng needs you: a question, the storyboard, completion, or a failure.
Answer every question in the batch with one `hs chat answer` call, then wait again.

## Read the plan and its price

**Delegate to AI**: send this to an assistant connected to hs:

```text
Show me the storyboard and production quote
for project [project ID]:
run hs plan confirm --estimate,
list each scene beside its narration,
and tell me the quote and my credit balance.
Only look; do not approve.
If there is only a production brief,
tell me which details are not available yet.
```

**Do it yourself**:

```bash
hs plan confirm --estimate
```

This shows the available plan and its production estimate without approving anything. If it shows only a production brief, the detailed storyboard is not available yet. Ask for a change before approval if needed; review the updated plan and estimate before deciding.

## Approve the plan

**Delegate to AI**: send this to an assistant connected to hs:

```text
I approve the plan for project [project ID]
at the quote you showed me ([credits] credits); start production.
Follow its progress and tell me when it reaches READY,
then use hs account bill --pid [project ID]
to tell me the project total.
Tell me if the total is unavailable.
```

**Do it yourself**:

```bash
hs plan confirm
```

**This spends credits and cannot be undone.** It starts production. The amount shown at approval is an estimate. First production is charged by actual use and never exceeds the estimate.

## Follow production

**Delegate to AI**: send this to an assistant connected to hs:

```text
Project [project ID] is in production.
Check its progress and tell me when it reaches READY or fails.
If it fails, tell me why first;
do not submit it again or create another project.
```

**Do it yourself**:

```bash
hs wait
```

Huasheng renders clip by clip. Wait until it finishes, or edit clips that are already done.

## Edit clips

**Delegate to AI**: send this to an assistant connected to hs:

```text
Clip [clip number] of project [project ID] needs fixing.
To change the narration, make it: [new narration].
To change the footage, list the alternatives
with hs clip candidates and tell me what each one shows;
after I choose, apply it with hs clip pick
and keep the narration.
Do not pay to generate new footage.
Afterwards, tell me whether the voice and footage updated.
```

**Do it yourself**:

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Adjust the look of project [project ID]:
[aspect ratio, subtitles, background music and so on];
change these directly.
To change the narrator, find [voice name] with hs voice ls,
quote it with hs style voice [voice ID] --estimate
and show me the quote with my credit balance.
Change the voice only after I agree.
```

**Do it yourself**:

```bash
hs style
hs style aspect 9:16
hs style voice 磁性男音
hs style bgm off
```

Aspect ratio, voice, pace, subtitles and music. Changing the voice after production re-records
every clip and costs credits per character; `hs style voice <id> --estimate` quotes it first.

## Motion graphics

**Delegate to AI**: send this to an assistant connected to hs:

```text
Add an animation over clip [clip number] of project [project ID]:
[what it should show].
Request it with hs mg add, wait until it is done
and tell me the new animation's ID and what it looks like.
Hide an animation I do not like rather than deleting it.
```

**Do it yourself**:

```bash
hs mg ls
hs mg show 12345
hs mg hide 12345
```

List, show or hide animations. `hs mg add --clip 3 "a bar chart"` and `hs mg edit 12345 "make
the title larger"` ask Huasheng to add or change one; they are requests in the conversation, so
follow them with `hs wait`.

## Undo and history

**Delegate to AI**: send this to an assistant connected to hs:

```text
The last change to project [project ID] was wrong.
List the recent edits with hs history ls,
then undo one step and tell me the current state.
I understand undoing does not refund credits already spent.
```

**Do it yourself**:

```bash
hs history ls
hs history undo
hs history goto 2
```

`undo` and `redo` step through individual edits. `goto` jumps to just after one of your
instructions. Checkpoints appear once the video has been produced.

## Export

**Delegate to AI**: send this to an assistant connected to hs:

```text
When project [project ID] reaches READY,
export the MP4 to [local path]
and give me the file path.
Exporting spends no credits. Do not post it.
```

**Do it yourself**:

```bash
hs export --out ./video.mp4
```

Export once the project reaches `READY`. Exporting spends no credits; for the watermark, the AI-generated mark and posting, see [Export and publish](export-and-publish.en.md).

## Project states

**Delegate to AI**: when you are unsure of the next step, send this to the assistant:

```text
Check what state project [project ID] is in
and tell me what to do next.
Read only; do not change anything.
```

**Do it yourself**: run `hs project show <pid>` and act on the table below.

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
