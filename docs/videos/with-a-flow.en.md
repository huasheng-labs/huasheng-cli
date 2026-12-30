# Make a video with a Flow

[Video guide](quickstart.en.md)　·　[简体中文](with-a-flow.md)

A published Flow is a reusable video workflow: its own agent and tools, running on Huasheng. A
Flow video works like the website's Pro page, a conversation rather than a storyboard.

## Choose a format before starting a run

**Delegate to AI**: have the assistant find a Flow first; send this to an assistant connected to hs:

```text
I make a weekly night-sky short for beginners.
Find a published Flow that can turn my observing notes
into a vertical explainer:
search with hs flow ls --search
and read the details with hs flow show.
Show me its name, ID, and what input it expects;
don't start it or upload my notes yet.
If you are unsure of the steps,
run hs docs read videos/with-a-flow first.
```

Review the actual Flow description. If it fits, send this to the assistant:

```text
Use Flow [Flow ID] and upload only the files I approve:
[file paths].
I understand there is no storyboard quote
and the run can spend credits; I approve that for this video.
When the Flow asks a question or shows a card,
give me the options as they are and let me choose.
Tell me the project ID.
```

If a card offers a chart or a sky view, choose in context: “Use the sky view; bring the chart in when you name the constellation.” The assistant sends your choice to the same project and follows its reply and background tasks. Request a local cut when ready. If the labels are hard to read, give that feedback in the Flow conversation rather than asking for a standard clip edit.

**Do it yourself**: use the commands in the sections below.

## Browse and start

**Delegate to AI**: send this to an assistant connected to hs:

```text
Make a video with Huasheng Flow [Flow ID]
from this script: [your script].
First use hs flow show [Flow ID] to tell me what input it needs;
create the project with hs project create --flow
only after I confirm.
I understand the run spends credits
and approve that for this video.
Tell me the project ID.
```

**Do it yourself**:

```bash
hs flow ls
hs flow show 123
hs project create --flow 123 --script "A short video about space"
```

`hs flow ls` browses the published library; `--search <text>` narrows it. `hs flow show <id>`
displays a Flow's public details. Neither needs sign-in. A project keeps its Flow;
`hs make --pid <pid>` cannot change it.

## The conversation loop

**Delegate to AI**: send this to an assistant connected to hs:

```text
The Flow on project [project ID] is waiting for me.
List its question or card options as they are
and do not choose for me.
After I answer, reply to a question with hs chat answer
and to a card with hs chat send,
then follow the reply and its background tasks.
Stop and ask me if it asks again.
```

**Do it yourself**:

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Send these files to the Flow on project [project ID]:
[file paths], with this message: [your instruction].
Send only the files I listed
and do not add them to my material library.
Follow its reply afterwards.
```

**Do it yourself**: send them with `hs chat send --attach <file> "<message>"`.

On a Flow video, `--material` / `--folder` (up to 100 files at create) and `--attach` (up to 100
per message) are uploaded with the message as on the website, up to 20 GB each. Nothing is added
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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Show me which background tasks and queued messages
project [project ID] has (hs task ls, hs chat queue).
Ask me before stopping a task or withdrawing a message.
```

**Do it yourself**: use the commands below to inspect and manage them.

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Use Flow [Flow ID] with hs make to make a video from this script:
[your script], exported to ./video.mp4.
I approve the credits this run spends.
When it stops with FLOW_INPUT_REQUIRED,
give me the questions as they are and let me answer,
then continue the same project with the command it prints;
do not start over.
When it is done, give me the file path and project ID.
Do not post it.
```

**Do it yourself**:

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` creates the video and follows production for you, but it never answers a Flow's own
questions or cards. When the Flow asks something, `make` stops with `FLOW_INPUT_REQUIRED`, lists
the questions and prints the command that answers them: `hs chat answer` for a question,
`hs chat send` for a card. Run that, then continue with the `hs make --pid <pid>` command it
prints. It keeps following the same project, stopping again if the Flow asks for more input, and downloads the video when ready.

## Where to go next

| You want to | Read |
|---|---|
| Control the storyboard and each clip | [Standard videos](standard.en.md) |
| Download or publish the finished video | [Export and publish](export-and-publish.en.md) |
| Upload your own footage as attachments | [Materials](materials.en.md) |
| Build and publish your own Flow | [Develop a Flow with hs](../flows.en.md) |
| Know what costs credits | [Credits](credits.en.md) |
