# Credits

[简体中文](credits.md) · **English**

Making a video costs credits. This page says what costs credits, how to see the price first, and which
steps cannot be taken back.

## Make the budget a decision

> “The current cut sounds too formal. What would it cost to change the narrator on this produced standard video? Compare the quote with my remaining balance. Don’t change the voice yet.”

Give the assistant the voice you want to price. Expect a balance and a quote for **re-recording every clip**, not just the line you disliked. If that is too much, keep the current voice. If it fits, approve that specific voice change on that project, then ask to hear the result and check the bill for the latest round. Undoing an edit does not refund it. For work without a quote, such as starting a Flow, “show me the price first” is not consent to run it and find out afterwards.

## What costs credits

A command does what its verb says, including when that costs credits. It says what it cost. Nothing
asks "are you sure".

These spend credits:

| Command | What it charges for |
| :--- | :--- |
| `hs plan confirm` | Approving the storyboard: production starts |
| `hs make` | On a standard video, approves the storyboard on your behalf. Check the bill for the whole run; the approval is not a quote for every operation. A Flow video has no storyboard approval step. |
| `hs fast on` | Priority processing |
| `hs video generate …` | AI video for a clip |
| `hs style voice <id>` | A new narrator after production: every clip is narrated again |
| `hs material add <files>` | Adding a video to your library: Huasheng analyses it |

Most other steps are charged for the work Huasheng actually does, so they cannot be priced in
advance. A Flow video is charged as the Flow works.

## See the price first

Add `--estimate` to see the price. It changes nothing:

| Before you… | Look with |
| :--- | :--- |
| `hs material add <files>` | `hs material add <files> --estimate` |
| `hs plan confirm` | `hs plan confirm --estimate` |
| `hs video generate …` | `hs video generate … --estimate` |
| `hs style voice <id>` | `hs style voice <id> --estimate` |
| `hs fast on` | `hs fast on --estimate` (the same as `hs fast`) |
| `hs project rm <pid>` | `hs project show <pid>` |
| `hs publish --submit` | `hs publish` (same options, nothing posted) |

## What cannot be taken back

Four steps cannot be undone:

- `hs plan confirm`
- `hs fast on` while the video is queued
- `hs project rm`
- `hs publish --submit`

Credits already spent are not refunded. This includes a new narrator after production
(`hs style voice`): the edit can be undone from a checkpoint, but the credits are not returned.

## See what was spent

```bash
hs account                    # balance and membership
hs account bill               # what the credits were spent on
hs account bill --run latest  # what the last round of work on a video cost
```

## Where to go next

| You want to | Read |
|---|---|
| Make a video and see its price before confirming | [Standard videos](standard.en.md) |
| Add your own footage | [Materials](materials.en.md) |
| Look up a command | [Command reference](../reference/cli.en.md) |
