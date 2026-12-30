# Error code reference

[hs overview](../overview.en.md)　·　[简体中文](errors.md)

Codes are what `error.code` carries in `--json` output. Exit codes are listed in
[Machine interface](machine-interface.en.md#exit-codes). See `hs help errors` for the built-in
reference. An [MCP assistant](../connect.en.md#what-the-agent-can-do) can inspect the project or task for you. If a write’s outcome is unknown, give it the existing ID or receipt and ask for status, not another submission.

## Signing in (exit 8)

| Code | Meaning | What to do |
|---|---|---|
| `NO_CREDENTIAL` | Not signed in | `hs auth login` |
| `CREDENTIAL_EXPIRED` | Session expired | `hs auth login` |
| `NOT_LOGGED_IN` | Huasheng says you are signed out | `hs auth login` |
| `CSRF_FAILED` | Session token mismatch | `hs auth login` |

## Credits (exit 6 — top up, subscribe, or wait)

| Code | Meaning | What to do |
|---|---|---|
| `INSUFFICIENT_POINTS` | Not enough credits | `hs account` to check balance |
| `VIP_REQUIRED` | Needs a membership or top-up; also returned for a zero balance when starting a video | Top up or subscribe |
| `DAILY_LIMIT` | Today's limit on new videos is used up; `error.retry_at` says when it resets | Wait for `retry_at` |

## Temporary failures (usually exit 75)

Wait for `retry_after_ms` when given. If a project or task was already created, use its recovery command rather than repeating creation.

| Code | Meaning |
|---|---|
| `RATE_LIMITED` | Account allowance used up for now; hs already waited up to `HS_RATE_LIMIT_WAIT` |
| `RUN_CONCURRENCY_LIMIT` | No task slot became available. Wait for ongoing work; in `hs make` this is exit 5, not 75. |
| `NETWORK_ERROR` | Could not reach the service or complete a read. Check connectivity; if a receipt was printed, resume that operation. |
| `STREAM_IDLE` / `STREAM_INTERRUPTED` | The live feed disconnected |
| `DOWNLOAD_TIMEOUT` | File download timed out |
| `CLIP_BUSY` | That clip is busy — try again shortly |
| `CALL_BUDGET_EXHAUSTED` | Not enough time remaining in the call budget; nothing was sent |
| `HTTP_ERROR` (retryable) | Huasheng returned a retryable server error |
| `NOT_LOGGED_IN` (suggested_action `retry`) | hs already renewed the session |
| `PLAN_CONTINUATION_UNCERTAIN` (retryable) | Approved and sent; hs is still watching for production to start |

## Not safe to repeat (exit 7 — check state first)

| Code | Meaning | What to do |
|---|---|---|
| `WRITE_OUTCOME_UNKNOWN` | A change was sent but no answer came back | Check `hs project ls` / `hs project show`, then decide |
| `CREATE_OUTCOME_UNKNOWN` | Creation was not confirmed and the video is not in recent videos | Check `hs project ls`; never re-run the original command |
| `*_UNCERTAIN` (not retryable) | The operation may already have taken effect | Inspect the relevant project, conversation or saved receipt first. Review `next_command`: it may propose a write, not just a status check. |

## Account restricted (exit 9)

| Code | Meaning | What to do |
|---|---|---|
| `ACCOUNT_RESTRICTED` | Huasheng has restricted this account; retrying will not help | Contact Huasheng support |

## Access

| Code | Meaning |
|---|---|
| `NO_PERMISSION` | Not your video — seeing it does not mean you can change it |
| `PROJECT_NOT_FOUND` | No such video, or it is not yours |

## Wrong moment

| Code | Meaning |
|---|---|
| `NOT_READY_TO_CONFIRM` / `NOT_READY_TO_EXPORT` / `NOT_PAUSED` / `NOTHING_RUNNING` | Command issued at the wrong project state |
| `VOICE_CHANGING` | Huasheng is still working; the voice change did not start — wait, then try again |
| `VOICE_LOCKED` | Narrated by your own recording: no voice to change |
| `VOICE_CHANGE_FAILED` | Voice change stopped with clips missing narration — check `hs clip ls` |
| `FOOTAGE_NOT_READY` | Your upload is still being processed — retry with the id hs printed |

## Not available for this video

| Code | Meaning |
|---|---|
| `STANDARD_PROJECT_ONLY` | A Flow video; the command is for standard videos only (exit 1 or 2) |
| `FLOW_PROJECT_ONLY` | A standard video; the command is for Flow videos only (exit 1 or 2) |
| `VIEW_NOT_FOUND` | `hs host rpc --view <view_id> --body <json>` / `hs host call --view <view_id> --name <tool>`: that card is no longer open — `hs host views` lists open cards |
| `VIEW_CALL_NOT_FOUND` | `hs host call --view <view_id> --name <tool>`: the card call is gone; start a new call |
| `NOT_BACKGROUNDABLE` | This Flow session does not allow background tasks |
| `UNSUPPORTED_PROJECT` | Made with the retired classic workflow — open it on the site |

## Your input

| Code | Meaning |
|---|---|
| `INVALID_INPUT` | Not a valid value (the message says what is allowed); exit 2 for an unknown option |
| `UNKNOWN_COMMAND` | No such command or subcommand (exit 2) |
| `NOT_RETRYABLE` | `hs chat retry` only helps a video that timed out in the queue |
| `ANSWER_REJECTED` | Huasheng refused the answer twice; the question is still open |
| `CLIP_NOT_FOUND` / `CANDIDATE_NOT_FOUND` / `MOTION_NOT_FOUND` | No such clip, candidate, or animation |
| `UNKNOWN_SETTING` / `UNKNOWN_VOICE` / `VOICE_DELETED` / `BGM_NOT_FOUND` | No such style item |
| `MATERIAL_NOT_FOUND` / `SNAPSHOT_NOT_FOUND` / `FOLDER_NOT_FOUND` | Material, history version or folder not found; check its ID |
| `FOLDER_NOT_EMPTY` | The folder exists and still contains items. Move them out before removing the empty folder. |
| `FILE_TOO_LARGE` / `AUDIO_TOO_LONG` | File or audio exceeds the limit |
| `PRONUNCIATION_UNSUPPORTED` | Readings are not supported for this voice |
| `INVALID_TASK_ID` | Not a task handle hs printed (`export:…` `video:…` `flow:…` `run:…` `op:…`) |
| `TASK_NOT_FOUND` | No such task for this video, or its local record expired |
| `TASK_NOT_STOPPABLE` | An already-sent change cannot be stopped. Wait for it to land, then decide whether to undo it with `hs history undo`. |
| `TASK_NOT_READY` | A Flow background task just started; stop it again in a few seconds |

## Huasheng workspace

| Code | Meaning | What to do |
|---|---|---|
| `SANDBOX_START_FAILED` | Huasheng could not start the video's workspace; nothing changed | Run the same command again (exit 1, retryable) |
| `PLUGIN_LOAD_FAILED` | The video's Flow could not be loaded; retrying will not help until its author fixes it | Wait for the Flow author |
| `SANDBOX_TEMPLATE_MISSING` | The workspace template is unavailable | Contact Huasheng support |
| `WRONG_ENVIRONMENT` | The video belongs to another Huasheng site | Use the hs connected to that site |

## Flow development and publishing

| Code | Meaning | What to do |
|---|---|---|
| `FLOW_NOT_FOUND` | No such Flow in the library, yours, or at `--dir` | Check `hs flow ls` or `--dir` |
| `FLOW_NOT_LISTED` | The Flow is yours but no version of it has passed machine review yet (checking or rejected) | `hs flow show <id>` shows where it stands; wait for machine review, or fix it and publish again |
| `FLOW_VERSION_NOT_USABLE` | `--new-version`: the new version cannot be used to create projects (still checking, rejected, or there is no new version) | Wait until the new version passes machine review, or drop `--new-version` to use the public version |
| `FLOW_INPUT_REQUIRED` | `hs make` stopped for a Flow question or card (exit 5) | Answer the question or act on the card using the project page or `error.next_command`; then run `resume` |
| `FLOW_LOCK_OUTDATED` | The dependency lock does not match the project manifest | Synchronize `bun.lock` with the intended dependencies, then retry; do not add an unrelated package |
| `FLOW_PACK_INVALID` | The package has errors machine review rejects | Fix the listed issues and pack again |
| `FLOW_ARCHIVED` | The Flow was deleted with `hs flow rm <id>`; videos already made with it are not affected. Contact Huasheng to restore it if it was a mistake | — |
| `FLOW_BUSY` | Another process, dev session, or engine holds this Flow or project directory | Wait or stop it, then retry |
| `FLOW_SESSION_ENDED` | That dev session is no longer running | Use the shell command from a running `hs flow dev` |
| `FLOW_PACK_CONFIG` | Invalid package configuration, file selection or build declaration | Fix the specific field, selected files or build step named in the message, then pack again |
| `FLOW_RUNTIME_MISSING` | Missing project manifest or locally pinned preview image | Restore the manifest, or rebuild the missing preview image / use a published Runtime pin, as the message indicates |
| `FLOW_HS_UPGRADE_REQUIRED` | The project pins a Runtime from a newer hs | Run `hs upgrade`, then retry |
| `FLOW_RUNTIME_UPGRADE_REQUIRED` | The project's Runtime pin is too old for dev | Run `hs flow upgrade` |
| `FLOW_ENGINE_UNSUPPORTED` | This computer has no private Flow engine | Cloud Flow commands still work; local dev needs macOS 13+ or Windows x64 with WSL 2 |
| `FLOW_ENGINE_SETUP_REQUIRED` | Windows needs virtualization support (WSL 2) turned on first | Enable WSL 2 |
| `FLOW_ENGINE_DOWNLOAD` | Download interrupted, integrity check failed, or unsupported image format | Retry interrupted or damaged downloads; upgrade hs if the message says it cannot read the format |
| `FLOW_ENGINE_DISK_FULL` | The engine disk is full | Free space under `~/.hs` |
| `FLOW_ENGINE_FAILED` / `FLOW_ENGINE_CONFIG` | Engine failed or its configuration could not be read | Inspect the configuration or log named in the message, if given |
| `FLOW_ENGINE_SHARES` / `FLOW_ENGINE_PATH_TOO_LONG` | Too many shared directories or a real path is too long | Use fewer shared parent directories, or shorten the actual data path as directed; a symlink does not shorten it |
| `FLOW_INITIALIZATION_UNCERTAIN` | `dev` was interrupted while submitting the first brief | Reopen with `next_command` (no `--script`), check the conversation, and send the brief if missing |
| `FLOW_PUBLISH_UNCERTAIN` | A publish write may have succeeded | Follow the printed recovery command (normally `hs flow publish --resume` with the original directory or Flow ID); do not start a fresh publish |
| `FLOW_SERVER_UPGRADE_REQUIRED` | The connected site does not support this Flow Studio operation | Contact the site administrator; updating the local CLI alone does not enable the operation |
| `FLOW_REVIEW_REJECTED` | Machine review rejected the version; `review_reason` says why | Fix the package and publish again |
| `FLOW_REVIEW_DECLINED` | Human review declined the version; `review_reason` is the reviewer's reason | Change the Flow as the reason says and publish again |
| `FLOW_REVIEW_REVOKED` | An administrator revoked the version's approval; `review_reason` says why | Change the Flow as the reason says and publish again |
| `FLOW_REVIEW_FAILED` | Huasheng's review service failed, not the package (the stored reason is not shown) | Publish again |
| `FLOW_REVIEW_IN_PROGRESS` | Only from older Huasheng servers: one version is reviewed at a time; nothing new was uploaded | Follow the printed `next_command` for that review and wait for it to finish before publishing another version |
| `FLOW_TAKEN_DOWN` | `hs flow release <id>`: Huasheng took the Flow down; `taken_down_reason` says why | Contact Huasheng to have it restored; publishing again does not help |
| `FLOW_NOTHING_TO_RELEASE` | `hs flow release <id>` found no new version pending publish: the new version is still checking or in review, was rejected, or there is no new version (the public version is already the newest); `latest_status` says which | Wait for the review, or change the Flow and publish again; `hs flow show <id>` shows where it stands |
| `FLOW_RELEASE_STALE` | The new version can no longer be made public (a newer version was submitted or its state changed meanwhile) | `hs flow show <id>` shows the current state |

## Publishing

| Code | Meaning | What to do |
|---|---|---|
| `CAPTCHA_REQUIRED` | Bilibili wants a security check | Finish the check in your browser |
| `PUBLISH_FAILED` | Bilibili declined the submission | The reason is passed through in `message` |
| `PUBLISH_NOT_READY` | Export the video before publishing | Run `hs export` first |
