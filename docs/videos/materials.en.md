# Your own footage

[Video guide](quickstart.en.md)　·　[简体中文](materials.md)

Add your own video and images to your material library, then offer them to any standard video.
Huasheng reads what is in your footage so it can pick shots from it.

## One shot now, or a library for later?

**Delegate to AI**: to change one shot, send this to an assistant connected to hs:

```text
The bridge appears four seconds into my aerial clip [file path].
Use that part for shot three of standard project [project ID]
(hs clip pick with --file and --start).
You may upload that file for this shot,
but don't import my shoot folder or pay to analyse it.
```

Ask the assistant to pin the file at that start time, then show you shot three in context. If it opens mid-pan, ask to move the start a second later; no need to import the file into the library. For a series where Huasheng should *find* shots across many files, send this instead:

```text
I want to add the videos in [folder path]
to my Huasheng material library.
List the files you propose adding
and quote their analysis cost
with hs material add and --estimate.
Wait for me to approve that list and price before adding anything.
Afterwards, tell me which material IDs are ready.
```

After import, ask for the ready material IDs before offering them to a new project. Sharing files with a Flow is a third route: approve the specific attachments, not a library import.

**Do it yourself**: use the commands in the sections below.

## Your library

**Delegate to AI**: send this to an assistant connected to hs:

```text
List the footage and folders in my Huasheng material library
(hs material ls) and tell me which items are ready
and which are still being analysed or failed. Read only.
```

**Do it yourself**:

```bash
hs material ls
hs material ls --folder 862
hs material ls --status ready
```

`--folder <id>` lists one folder. `--status ready|analysing|uploaded|failed` filters by state.
`--sort created` (the default) or `--sort updated` orders newest first; `--oldest` reverses it.
Only footage that has finished being read can be used in a video, and `hs material ls` shows
when it is ready.

## Add footage

**Delegate to AI**: send this to an assistant connected to hs:

```text
Add these files to my Huasheng material library:
[file paths], in folder [folder ID].
Quote them first with hs material add and --estimate;
show me each file's analysis cost and the total,
and add them only after I agree.
Then tell me the material IDs and the actual cost.
```

**Do it yourself**:

```bash
hs material add ./clips/*.mp4 --estimate
hs material add ./aerial.mp4 --folder 862
hs material add https://example.com/a.mp4 --name "aerial shot"
```

`hs material add` takes files on this computer, public addresses (no login needed), or ids from
`hs material ls --uploads`. `--name` sets what it is called; without it hs uses the file name.
`--folder <id>` puts it in a folder.

Adding video costs credits: Huasheng reads it, charged by the second. Images are read for free.
`--estimate` prices the same files and adds nothing. hs prints what each file cost as it goes,
and `hs material ls` shows what each one cost. If an upload breaks, nothing is added and nothing
is charged; run the same command again.

```bash
hs material add ./aerial.mp4 --with-caption @aerial.caption.json
```

`--with-caption` imports one file with your own description of what it shows. Huasheng stores
that instead of reading the file, so there is no analysis fee. `hs account` says whether this
site supports it; `hs help material` lists the required keys.

## Organize in folders

**Delegate to AI**: send this to an assistant connected to hs:

```text
Organize my Huasheng material library:
[folders to create, move or rename]; do these directly.
Before deleting any footage (hs material rm),
list the exact material IDs and names
and wait for my approval; deletion is permanent.
```

**Do it yourself**:

```bash
hs material mkdir "travel footage"
hs material mv 16966 --to 862
hs material rename 862 "drone shots"
hs material rmdir 862
hs material rm 16966
```

Folders are one level deep. `--to 0` moves footage back to the top level. `rmdir` only removes
an empty folder and never deletes footage. `hs material rm` deletes footage for good. Have the assistant show the exact IDs and wait for permission before deleting; `mv` and
`rm` take up to 200 ids at once.

## Uploads and the library

**Delegate to AI**: send this to an assistant connected to hs:

```text
List the files I uploaded while editing videos
(hs material ls --uploads).
Before reading any of them into my library,
quote it with --estimate and wait for my approval.
```

**Do it yourself**:

```bash
hs material ls --uploads
```

`--uploads` is a different set: files you sent while editing a video. Huasheng never read them,
so it cannot pick them for you. `hs material add <id>` with one of those ids reads it into your
library.

## Formats and limits

| Kind | Formats | Limits |
|---|---|---|
| Video | mp4, mov, mkv, webm | Up to 5 GB, at least 3 seconds, at most 2 hours |
| Image | png, jpg, jpeg | Up to 10 MB |

A Flow video takes files differently: they are uploaded with the message, up to 20 GB each, and
there is no library import or analysis fee for those attachments. The Flow’s work can still use credits. See [Videos with a Flow](with-a-flow.en.md).

## Use your footage for one clip

**Delegate to AI**: send this to an assistant connected to hs:

```text
Use my footage [file path or material ID] for clip [clip number]
of project [project ID], starting at [seconds] seconds.
Apply it with hs clip pick,
then tell me how the clip and the clips around it look.
```

**Do it yourself**:

```bash
hs clip candidates 3
hs clip pick 3 --candidate 2
hs clip pick 3 --file ./aerial.mp4 --start 4
```

Offering footage with `--material` or `--folder` when you create a video does not force Huasheng
to use it. To pin one piece to one clip of a standard video, use `hs clip pick`. `--candidate`
takes one of the options `hs clip candidates` lists; `--file` uses your own mp4, mov, jpg or png,
a public address, or a material id. Picking your own file is free; `--start` sets where in the
file the clip begins.

## Where to go next

| You want to | Read |
|---|---|
| Make a standard video step by step | [Standard videos](standard.en.md) |
| Send files to a Flow video | [Videos with a Flow](with-a-flow.en.md) |
| Download or publish the finished video | [Export and publish](export-and-publish.en.md) |
| Know what costs credits | [Credits](credits.en.md) |
