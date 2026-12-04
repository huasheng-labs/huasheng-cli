# Make your first video

[简体中文](quickstart.zh.md) · **English**

One command makes a finished video. This page covers that; the sections after it show how to steer
each step yourself.

## One command

```bash
hs make --script "Three little-known facts about Hangzhou's West Lake" --out ./out.mp4
```

`hs make` runs the whole workflow for you: it answers the agent's questions, approves the storyboard,
waits through production, and downloads the finished file.

```bash
hs make --script @script.txt --out ./video.mp4              # a script from a file
hs make --audio ./narration.m4a --out ./video.mp4           # your recording is the narration
hs make --script "Song dynasty tea whisking" --mode mg      # motion graphics, not footage
hs make --pid 123456789012345 --mode auto                   # resume where it stopped
```

`--mode` picks how the video is built: `clip` cuts from footage, `mg` adds motion graphics, and
`auto` (the default) lets Huasheng decide.

**`hs make` approves the storyboard for you, and that spends credits.** That is what "one command"
means; it prints what the approval cost. To read the storyboard and its price before anything is
charged, use the step-by-step path below. If `make` stops anywhere, it prints the exact command that
continues from that point. Copy that line rather than re-running your original one, which would
start a second video.

Optional project language: use `--locale en-US` or `--locale zh-CN` with `hs project create` or a
new `hs make --script "..."` or `hs make --audio <file>` request. `en-US` makes an English video;
omit it for Chinese. `hs make --pid <pid>` resumes in the video's own language and does not accept
`--locale`.

## With a Flow

If a published Flow makes the kind of video you want, name it and let it handle the rest:

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` creates the video and follows production, but it never answers a Flow's own questions or
cards. When the Flow asks something, `make` stops with `FLOW_INPUT_REQUIRED` and prints the command
that answers it. See [videos with a Flow](with-a-flow.md).

## Before it spends anything

To see a price without starting production, use the step-by-step path. These commands support `--estimate`; `hs make` itself does not:

```bash
hs plan confirm --pid <pid> --estimate
hs material add ./clip.mp4 --estimate
```

## Where to go next

| You want to | Read |
|---|---|
| Control the storyboard and each clip yourself | [Standard videos](standard.md) |
| Talk to a Flow instead of letting `make` drive it | [Videos with a Flow](with-a-flow.md) |
| Upload your own footage | [Materials](materials.md) |
| Export or publish the finished video | [Export and publish](export-and-publish.md) |
| Know what costs credits | [Credits](credits.md) |
