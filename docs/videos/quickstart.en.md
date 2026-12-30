# Make your first video

[hs overview](../overview.en.md)　·　[简体中文](quickstart.md)

Tell an AI assistant connected to hs who the video is for, what viewers should take away, and what you want back. You do not need to choose commands first.

**Hands-on:** follow the [standard editor walkthrough](standard.en.md), or run `make` below if you want to skip manual review. **With an assistant:** use the conversation below for review-first production, or the full brief in the one-command section for hands-off delivery.

## A first cut, in conversation

**Delegate to AI**: send this to an assistant connected to hs, replacing the brackets with your own details:

```text
Use Huasheng to make a [length, language, landscape or vertical]
video for [audience]: [the topic and what viewers should remember].
If you are unsure of the steps,
run hs docs read videos/standard first.
Create one standard project as a draft and tell me its project ID.
Answer questions my brief already covers and ask me about the rest.
Show me the storyboard and quote before production
and wait for my approval.
Don't upload my files or post the video.
```

**Do it yourself**: run the commands in the [standard editor walkthrough](standard.en.md). Here is what the conversation can look like.

**You:** “Make a 30-second vertical video in English for elementary students: why can we see our breath in winter? Start with a child breathing out on a cold morning and use an everyday comparison. I want to review the shots and price before production. No uploads or posting.”

**Assistant:** “Use a **standard video** for that: I can bring you the storyboard and its production estimate before approving it. A **published Flow** is better if you want a particular creator’s format. It may ask its own questions or show cards, but it has no standard storyboard quote and can spend credits as it works. Shall I start the standard draft?”

**You:** “Yes, draft only. Use a cold window as the comparison. Don’t call the cloud smoke.”

The assistant creates one standard project in English, keeps its ID, and waits. It can answer questions covered by your brief; it brings other choices back to you. Ask to see the **plan and current estimate**. Some projects show only a production brief before confirmation. If so, the assistant should say which details aren’t available and stop, not invent shots or approve the plan. When the storyboard includes shots, the exchange might look like this:

**Assistant:** “Shot 1: a child breathes out — ‘Why does my breath look like a cloud?’ Shot 2: a close-up of droplets — ‘As warm breath cools, some of its water vapor turns into tiny drops.’ Shot 3: a fogged window — ‘You can see drops on cold glass, too.’ The current estimate is [credits from the quote]. Should I start production?”

**You:** “Yes, approve this plan at the estimate you showed me. When it’s ready, export the MP4 for review; don’t publish.”

Watch the file. If the close-up looks like smoke, ask: “Show me alternatives for shot two that actually show droplets. Leave the opening and narration alone.” Choose the replacement, then request a fresh export. You’re still editing the same project.

After reviewing the plan and quote, copy this to approve production:

```text
Approve the plan for project [project ID]
at the quote you showed me ([credits] credits)
and start production.
When it is done, export the MP4 for review
and give me the file path and actual cost. Don't post it.
```

## One command: delegate the decisions too

Choose this only if you explicitly want the assistant to answer standard questions **and approve paid production without showing you the storyboard first**. It is not the draft-only route above.

**Delegate to AI**: send this hands-off brief to an assistant connected to hs:

```text
Use the standard editor to make a 30-second vertical video
in English explaining visible winter breath to elementary students.
Choose the script, shots, narration and footage.
For this video I authorize hs make to approve the plan
and spend credits without a shot-by-shot review.
Return the MP4 path, project ID and actual cost.
Don't upload my files or post the video.
If production fails, inspect the existing project
rather than starting another paid run.
```

**Do it yourself**: to run the equivalent task yourself:

```bash
hs make --script "Why can we see our breath in winter? A 30-second vertical explainer for elementary students" --locale en-US --out ./out.mp4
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
means; the approval estimate is not a receipt for the whole run. Check the bill for actual spend. To read the storyboard and its price before anything is
charged, use the step-by-step path below. If `make` stops anywhere, it prints the exact command that
continues from that point. Copy that line rather than re-running your original one, which would
start a second video.

Optional project language: use `--locale en-US` or `--locale zh-CN` with `hs project create` or a
new `hs make --script "..."` or `hs make --audio <file>` request. `en-US` makes an English video;
omit it for Chinese. `hs make --pid <pid>` resumes in the video's own language and does not accept
`--locale`.

## With a Flow

If a published Flow makes the kind of video you want, name it and let it handle the rest.

**Delegate to AI**: send this to an assistant connected to hs:

```text
Make a video with Huasheng Flow [Flow ID]
from this script: [your script].
First use hs flow show [Flow ID] to tell me what input it needs.
I understand a Flow has no storyboard quote
and spends credits as it runs; I approve that for this video.
When the Flow asks a question or shows a card,
give me the options as they are and let me choose.
When it is done, export the MP4
and give me the file path and project ID. Don't post it.
```

**Do it yourself**:

```bash
hs make --flow 123 --script "A short video about space" --out ./video.mp4
```

`hs make` creates the video and follows production, but it never answers a Flow's own questions or
cards. When the Flow asks something, `make` stops with `FLOW_INPUT_REQUIRED` and prints the command
that answers it. See [videos with a Flow](with-a-flow.en.md).

## Before it spends anything

To see a price without starting production, use the step-by-step path.

**Delegate to AI**: send this to an assistant connected to hs:

```text
Is the plan for project [project ID] ready?
Run hs plan confirm --estimate to show me the plan and its quote,
and check my credit balance.
Only look: do not approve or spend credits.
```

**Do it yourself**: these commands support `--estimate`; `hs make` itself does not:

```bash
hs plan confirm --pid <pid> --estimate
hs material add ./clip.mp4 --estimate
```

## Where to go next

| You want to | Read |
|---|---|
| Control the storyboard and each clip yourself | [Standard videos](standard.en.md) |
| Talk to a Flow instead of letting `make` drive it | [Videos with a Flow](with-a-flow.en.md) |
| Upload your own footage | [Materials](materials.en.md) |
| Export or publish the finished video | [Export and publish](export-and-publish.en.md) |
| Know what costs credits | [Credits](credits.en.md) |
