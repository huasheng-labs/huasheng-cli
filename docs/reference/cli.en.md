# Command reference

[hs overview](../overview.en.md)　·　[简体中文](cli.md)

To work in chat instead, [connect your assistant and try a read-only check](../connect.en.md#check-the-connection). In a terminal, use the commands below.

Every `hs` command follows the same positional-object convention: **the object comes first as a
plain argument**, then options. For example, `hs project show <pid>`, `hs clip edit 3 --text "..."`,
`hs task wait <task>`. Run `hs use <pid>` once to record the current video, then leave
`--pid` off subsequent commands; an explicit `--pid` always wins. `hs make` is the exception: without
`--pid` it starts a new video.

Commands marked **spends** can spend credits, go public, delete for good, or replace hs.
`hs help commands` marks high-risk commands; the risk can depend on the options. Only `hs plan confirm`, `hs fast on`, `hs material add`, `hs video generate` and `hs style voice <id>` accept `--estimate` to quote the price without starting work. Check actual charges with `hs account bill`.

## Read guides offline

`hs docs` (or `hs docs list`) lists the public guides bundled with your version of hs. Copy a topic ID to read it: `hs docs read videos/quickstart` or simply `hs docs videos/quickstart`. Add `--lang zh` for Simplified Chinese (default: `en`). Add `--json` for a `topics` array when listing, or the full `markdown` string when reading. No sign-in or network connection is needed.

**Delegate to AI**: to have an assistant read the guides before acting, send it this:

```text
Run hs docs list to see the available guides,
then read the one that matches what I want
with hs docs read [topic ID] and follow its steps.
Ask me before spending credits, posting a video,
making a Flow public or deleting anything permanently.
```

In an MCP client, read `hs://docs` for the bilingual index, then read one of its topic URIs, such as `hs://docs/en/videos/quickstart`.

The reference below covers six groups, including card hosting for applications. `hs help` shows the five general-purpose groups.

## Make videos

| Command | What it does | |
| :--- | :--- | :--- |
| `hs make --script <text\|@file> [--out <file>]` | Script or recording in, finished video out | **spends** |
| `hs make --audio <file\|url> [--out <file>]` | Your own narration recording as the script | **spends** |
| `hs make --pid <pid> [--mode auto\|clip\|mg]` | Resume or complete a video already created | **spends** |
| `hs project create --script <text\|@file>` | Start a video and print its `pid` | |
| `hs project create --audio <file\|url> [--transcript <text\|@file>]` | Audio mode: your narration instead of a script | |
| `hs project ls [--limit 20]` | Your recent videos | |
| `hs project show <pid> [--timeline]` | State, settings, and what can happen next | |
| `hs project rm <pid>` | Delete a video permanently | **spends** |
| `hs use <pid>` / `hs use` / `hs use --clear` | Remember, show, or forget the current video | |
| `hs wait [--deadline <seconds>]` | Wait for a question, storyboard, completion, or failure | |
| `hs chat answer <answer\|@file>` | Answer the question it is waiting on | |
| `hs chat send [--clip <#>] [--attach <id\|file\|url>] <message\|@file>` | Give a direction, optionally about one exact clip | |
| `hs chat history [--limit 20]` | What has been said so far | |
| `hs chat watch [--live] [--deadline <seconds>]` | Follow progress. With `--json`, streams NDJSON (one event per line) | |
| `hs chat retry` | Requeue a video that timed out waiting | |
| `hs chat queue [<item> --text … \| --remove \| --steer]` | Flow videos: list the messages waiting while the Flow is busy; reword, withdraw or steer one | |
| `hs task ls` | Work still in flight for the video | |
| `hs task wait <task> [--deadline <seconds>]` | Read-only: wait for one task | |
| `hs task stop <task>` / `hs task stop --all` | Stop one task, or every Flow background task | |
| `hs task background flow:<task_id>` | Flow videos: let the reply go on while a task runs | |
| `hs export [--out <file>] [--deadline <seconds>]` | Wait for rendering and download | |
| `hs export --no-wait [--out <file>]` | Submit the export and return the task at once | |
| `hs export --task <task_id> [--out <file>]` | Resume waiting for an export already started | |
| `hs publish [--title …] [--tag …] [--cover …]` | Prepare submission and show the upload page | |
| `hs publish --submit [--title …]` | Post to Bilibili — this is public and cannot be undone | **spends** |
| `hs fast` | Show the queue position and the price of priority processing | |
| `hs fast on [--estimate]` | Switch to priority processing | **spends** |
| `hs fast off` | Switch back to standard processing | |

`hs project create --fast` can spend credits. On standard videos a new `--material` file or URL can incur a library charge; with `--flow` it is a message attachment instead. `hs chat send --attach <file|url> <message>` is treated as high risk because standard videos add the attachment to the library; an existing material ID avoids this charge. `hs chat answer --video-generation @generation.json` submits paid generation.

Check active exports with `hs task ls`; `hs task wait export:<task_id>` waits for one export. Existing CLI scripts can still use the compatibility action `export status` with `--pid <pid> --task <task_id>` to check one accepted export without waiting or downloading.

Task handles printed by commands: `export:<task_id>`, `video:<run_id>`, `run:<run_id>`,
`op:<id>`, `flow:<task_id>`. Pass the handle unchanged to `hs task wait <task>` or `hs task stop <task>`.

## Standard editor

These commands work only on standard videos. A Flow video refuses them with `STANDARD_PROJECT_ONLY`.

| Command | What it does | |
| :--- | :--- | :--- |
| `hs plan show` | The storyboard, or the written brief before there is one | |
| `hs plan confirm [--estimate]` | Approve the storyboard. `--estimate` shows the price and approves nothing | **spends** |
| `hs clip ls` | Every clip: length, footage, first line of narration | |
| `hs clip show <clip>` | One clip in full | |
| `hs clip edit <clip> --text "…"` | Rewrite the narration | |
| `hs clip edit <clip> --say "word=reading"` | Set how the narrator reads a word | |
| `hs clip add <text> [--after <clip>\|--before <clip>]` | Insert a new clip | |
| `hs clip rm <clip>` | Remove one clip | |
| `hs clip split <clip> --at <line>` | Split after a line of narration | |
| `hs clip merge <clip> --into <clip>` | Merge two neighbouring clips | |
| `hs clip retry <clip>` | Rebuild a clip that failed | |
| `hs clip dub <clip> [--text "…"]` | Re-record the voice for one clip | |
| `hs clip candidates <clip> [--captions]` | Other footage options for this clip | |
| `hs clip pick <clip> --candidate <#\|uuid>` | Use one of the candidates | |
| `hs clip pick <clip> --file <mp4\|jpg\|url> [--start <s>]` | Use your own footage for this clip | |
| `hs clip srt [--out <file>]` | Export subtitles as SRT | |
| `hs mg ls` / `hs mg show <animation>` | List or show motion graphics | |
| `hs mg hide <animation>` / `hs mg rm <animation>` | Hide or permanently delete an animation | **spends** (`rm`) |
| `hs mg add --clip <#> ["description"]` | Ask Huasheng to add one (follows with `hs wait`) | |
| `hs mg edit <animation> "what to change"` | Ask Huasheng to change one (follows with `hs wait`) | |
| `hs style [<setting> [<value>]]` | Read or change the look and sound | |
| `hs style voice <id> [--estimate]` | Change the narrator voice; re-records the whole video | **spends** |
| `hs history ls` | Edit history and checkpoints | |
| `hs history show <version>` | Look at a checkpoint without moving | |
| `hs history undo` / `hs history redo` | Step back or forward one edit | |
| `hs history goto <version>` | Jump to just after one of your instructions | |
| `hs video models` | AI video models and their prices | |
| `hs video generate --clip <#> --spec <json\|@file> [--estimate]` | Generate AI video for a clip | **spends** |

## Account

| Command | What it does | |
| :--- | :--- | :--- |
| `hs auth login` | Sign in with your Bilibili account, in the browser | |
| `hs auth login --no-browser [--port <n>]` | Interactive: open the printed URL in a browser on another device, sign in, then paste the redirect URL back | |
| `hs auth status` | Whether the saved session still works | |
| `hs auth refresh` | Renew the session without signing in again | |
| `hs auth logout` | Forget the saved credentials | |
| `hs account [--locale <locale>]` | Credit balance, membership, and what this site supports for a new video | |
| `hs account bill [--pid <pid>] [--limit 20]` | Recent spending, plus project charges and Geo usage with --pid | |
| `hs account bill --run latest` | Tool charges and Geo usage for one round. Replace latest with a run ID to select an earlier round | |
| `hs material ls [--folder <id>] [--limit 20]` | Your footage library | |
| `hs material add <file\|url\|id> [--name …]` | Add footage to the library | **spends** |
| `hs material add <file\|url\|id> --estimate` | What adding would cost, without adding anything | |
| `hs material rm <id>` | Delete footage permanently | **spends** |
| `hs material mkdir <name>` | Make a folder | |
| `hs material mv <id> --to <folder>` | Move footage to a folder | |
| `hs material rename <folder> <name>` | Rename a folder | |
| `hs material rmdir <folder>` | Remove an empty folder; never deletes footage | |
| `hs pref ls` / `hs pref show <id>` | Style preferences | |
| `hs pref add "name" "text"` / `hs pref edit <id>` | Save or change a preference | |
| `hs pref rm <id>` | Delete a preference permanently | **spends** |
| `hs voice ls [--search <text>]` | Narrator voices | |

## Flows

| Command | What it does | |
| :--- | :--- | :--- |
| `hs flow ls [--search <text>]` | Browse published Flows | |
| `hs flow show <id>` | One Flow's public details; for your own Flow, also the newest version's state and why it did not pass | |
| `hs flow init [<directory>]` | Start a new Flow project | |
| `hs flow dev [--dir <flow-dir>]` | Run a Flow locally against the Huasheng website | |
| `hs flow resources` | Check session CPU, memory and OOM records. Requires hs 0.7.9+ on macOS or hs 0.7.10+ on Windows x64 with managed WSL 2 and [Linux with a local Docker setup](../flows.en.md). Unavailable metrics show as `n/a` | |
| `hs flow configure --cpus <n> --memory-gib <n>` / `hs flow configure --reset` | Set the primary macOS engine size or restore automatic sizing (hs 0.7.9+). On Windows and Linux, set per-container limits for new dev sessions (hs 0.7.10+). Use `--reset` to clear them. Check `scope` and `mode` with `hs flow resources --json` | |
| `hs flow shell <session-id>` | Open a shell in a running dev session | |
| `hs flow pack [--dir <flow-dir>]` | Build and validate the package | |
| `hs flow upgrade [--dir <flow-dir>] [--check]` | Update the project’s SDK and Runtime; `--check` previews the update without changing files | |
| `hs flow publish [--dir <flow-dir>] [--cover …] [--auto-release]` | Publish a new version for review. Once machine review passes it goes to human review and you can already create projects with it; after review it is pending publish unless you pass `--auto-release`, which makes it public. Publishing again while the new version is not public yet replaces it | **spends** |
| `hs flow publish --resume` | Reconcile the saved submission or follow its review; does not repack, upload or submit a new version. MCP still classifies it as `hs_commit` | **spends** (publish command classification) |
| `hs flow release <id>` | Make the new version (the newest one submitted, once it passed review and is pending publish) the public one, so anyone on the website can create projects with it; there is no version to choose and older versions are never made public | **spends** |
| `hs flow ls --mine [--state active\|deleted\|all]` | Your own Flows, including unpublished and deleted | |
| `hs flow edit <id> --summary <text> [--auto-release]` | Change a Flow's display details (also `--name`, `--cover`, `--description`, `--field`): submits a content-only new version that reuses an earlier version's package (the result says which) and replaces the version that was not public yet; once it passes Huasheng's review make it public with `hs flow release <id>`, or pass `--auto-release` to make it public as soon as it passes | **spends** |
| `hs flow rm <id>` | Delete a Flow; videos already made with it are not affected, and Huasheng can restore it if it was deleted by mistake | **spends** |
| `hs flow specs` / `hs flow fields` | Runtime sizes and display fields | |

## Hosting cards

For applications that render a Flow's cards themselves. Most people never need these.

| Command | What it does | |
|---|---|---|
| `hs host views` | Cards the Flow opened, with their data | |
| `hs host rpc --view <view_id> --body <json>` | Read a card's template and tool list | |
| `hs host call --view <view_id> --name <tool>` | Run a card's tool when the user clicks it | **spends** |

## This computer

| Command | What it does | |
| :--- | :--- | :--- |
| `hs upgrade` | Update hs to the latest release | **spends** |
| `hs upgrade --check` | Report installed and available versions only | |
| `hs version` | Print the version of hs | |
| `hs mcp serve` | Run as an MCP server so an AI client can use Huasheng | |
| `hs help [<command>\|<guide>]` | The built-in reference | |

See [Connect an AI client](../connect.en.md) for MCP server setup, and
[Machine interface](machine-interface.en.md) for `--json`, exit codes, and task automation.
