# Credits

[Video guide](quickstart.en.md)　·　[简体中文](credits.md)

Making a video costs credits. This page says what costs credits, how to see the price first, and which
steps cannot be taken back.

## Make the budget a decision

**Delegate to AI**: send this to an assistant connected to hs:

```text
The current cut of project [project ID] sounds too formal.
What would it cost to change the narrator
of this produced standard video to [voice name]?
Quote it with hs style voice [voice ID] --estimate
and compare the quote with my remaining balance.
Don't change the voice yet.
```

Give the assistant the voice you want to price. Expect a balance and a quote for **re-recording every clip**, not just the line you disliked. If that is too much, keep the current voice. If it fits, approve that specific voice change on that project, then ask to hear the result and check the bill for the latest round. Undoing an edit does not refund it. For work without a quote, such as starting a Flow, “show me the price first” is not consent to run it and find out afterwards.

**Do it yourself**: quote with the `--estimate` commands in the See the price first table below, then decide.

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
I want to [the operation, for example add footage,
approve a plan or turn on priority processing].
First quote it with the matching command and --estimate,
show me the quote with my credit balance,
and run it only after I agree.
If it cannot be quoted, tell me first
rather than running it and checking the bill afterwards.
```

**Do it yourself**: add `--estimate` to see the price. It changes nothing:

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Check my Huasheng credits:
run hs account for my balance and membership,
then hs account bill --type out for recent spending.
If I gave you project ID [project ID],
also use hs account bill --pid [project ID]
for total charges and Geo usage.
Add --run latest for the latest round’s tool charges and Geo usage.
Read only.
```

**Do it yourself**:

```bash
hs account                    # balance and membership
hs account bill               # what the credits were spent on
hs account bill --pid <pid>                   # project total and Geo usage
hs account bill --pid <pid> --run latest      # current or most recent round
hs account bill --pid <pid> --run <run_id>    # a specific round
```

The project total includes model and tool charges. A round shows only tool charges that can be linked to it. Each tool charge is reported in whole credits, so a charge of 0.79 can appear as 0. The other tools count still includes such charges. Use the project total for exact spending. Do not add round charges to it.

Each successful Geo page or block counts as a request, including free and repeated reads. The breakdown shows requests, rows, pixels and bytes by operation and dataset. In `--json`, `usage.project_cost_cent` is the project total in hundredths of a credit and `usage.geo.user_cost` is the Geo charge in credits. A null value means unavailable. The ledger limit only affects recent entries.

## Where to go next

| You want to | Read |
|---|---|
| Make a video and see its price before confirming | [Standard videos](standard.en.md) |
| Add your own footage | [Materials](materials.en.md) |
| Look up a command | [Command reference](../reference/cli.en.md) |
