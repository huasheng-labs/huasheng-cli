# Export and publish

[Video guide](quickstart.en.md)　·　[简体中文](export-and-publish.md)

An MP4 for review and a Bilibili submission are two different deliveries. Tell your assistant which one you want.

**Delegate to AI**: send this to an assistant connected to hs:

```text
Export the West Lake cut to my computer with the AI-generated mark.
Give me the file path so I can check the closing shot.
Prepare the standard video's Bilibili post
with the title "West Lake" and the travel and hangzhou tags,
but don't submit it.
If you are unsure of the steps,
run hs docs read videos/export-and-publish first.
```

Expect the saved MP4 path and, separately, an upload-page link and a preview of the post fields. Watch the last cut and check the cover, title and tags. If you change a shot, export the revised video, not the old export task. If only the title changes, ask for a fresh post preview using the same export. Say “submit this version with these fields” only after reviewing both; asking for a link does not authorize submission. For a Flow, the upload page is where **you** complete the post.

**Do it yourself**: use the commands in the sections below.

## Download the video

**Delegate to AI**: send this to an assistant connected to hs:

```text
Export project [project ID] as an MP4 to [local path]
and give me the file path.
Export only: do not post it or prepare a post preview.
```

**Do it yourself**:

```bash
hs export --out ./video.mp4
```

Waits for rendering and downloads the finished file. Exporting spends no credits, and there is
no time limit by default. An export keeps going on Huasheng if hs stops waiting.

```bash
hs export --no-wait
hs task wait export:<task_id>
```

`--no-wait` submits the export and returns its task immediately; no file is downloaded yet.
`hs task wait export:<task_id>` follows one without downloading; `hs export --task <task_id>`
keeps waiting and downloads when ready.

```bash
hs export --watermark
hs export --ai-mark
hs export --no-ai-mark
```

`--watermark` includes the Huasheng watermark. `--ai-mark` and `--no-ai-mark` keep or drop the
small "AI generated" mark; the default is your account's setting, normally on.

## Preview the post

**Delegate to AI**: send this to an assistant connected to hs:

```text
Prepare a Bilibili post preview for project [project ID]:
run hs publish without --submit,
with the title [title] and the tags [tags].
Show me the upload page link and every field
that would be submitted (title, category, thumbnail, tags).
Do not submit.
```

**Do it yourself**:

```bash
hs publish --title "West Lake" --tag "travel,hangzhou"
```

Without `--submit`, `hs publish` exports the video, gives you the Bilibili upload page link, and
shows exactly what `--submit` would post. Nothing is posted. The title, category and thumbnail
are pre-filled from Bilibili's own suggestions; override only the ones you do not like:

| Option | What it sets |
|---|---|
| `--title <text>` | The title |
| `--tag <a,b,c>` | Tags, comma separated |
| `--cover <url>` | The thumbnail |
| `--set <key>=<value>` | Any other Bilibili field, by its own name; `source` is required for a repost |
| `--task <task_id>` | Reuse an export you already made instead of exporting again |

## Post to Bilibili

**Delegate to AI**: send this to an assistant connected to hs:

```text
I have reviewed the video and post preview for project [project ID]
and approve posting this version to my Bilibili channel
with these fields: title [title], tags [tags].
Run hs publish --submit with the same options as the preview.
A submission cannot be undone.
If Bilibili asks for a security check,
give me the link so I can finish it in my browser.
Tell me the result.
```

**Do it yourself**:

```bash
hs publish --submit --title "West Lake" --tag "travel,hangzhou"
```

**This is the only command that makes anything public.** It takes the same options as the
preview and submits the video to your Bilibili channel for review. It cannot be undone; to take
the video down, use Bilibili's creator studio. If Bilibili asks for a security check, hs stops
and gives you the link to finish it in your browser. If the network fails mid-publish, check
your creator studio before trying again.

```bash
hs publish --ai-label on
```

`--ai-label on|off` sets Bilibili's "AI-generated content" declaration on the post. It is only
allowed on videos narrated by a cloned voice. The setting is kept on the project; leave the
option out to keep it as it is.

## Flow videos

**Delegate to AI**: send this to an assistant connected to hs:

```text
Export Flow project [project ID] as an MP4,
then use hs publish to get the Bilibili upload page link for me;
I will post it there myself. Do not use --submit.
```

**Do it yourself**: run `hs export` or `hs publish` and finish the post on the upload page.

On a Flow video, `hs export` works the same way, including `--watermark`, `--ai-mark` and
`--no-ai-mark`. `hs publish` exports the video and hands back the Bilibili upload page, as the
website does; post it there. **`--submit` and `--ai-label` are refused** on a Flow video with
`STANDARD_PROJECT_ONLY`; set the AI-content label on the upload page instead.

## Where to go next

| You want to | Read |
|---|---|
| Make a standard video step by step | [Standard videos](standard.en.md) |
| Make a video with a published Flow | [Videos with a Flow](with-a-flow.en.md) |
| Upload your own footage | [Materials](materials.en.md) |
| Know what costs credits | [Credits](credits.en.md) |
