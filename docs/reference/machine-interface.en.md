# Machine interface

[hs overview](../overview.en.md)　·　[简体中文](machine-interface.md)

This page covers stable use from scripts, CI, and batch jobs. For interactive use and
command-by-command details, see the [Command reference](cli.en.md). For assistant calls, see [MCP tools, project IDs and job handles](../connect.en.md#what-the-agent-can-do); a connection-local `job_id` is not a CLI `task`.

## JSON output

Use `--json` on commands that support it. Ordinary queries return one JSON document on stdout (possibly pretty-printed), not one record per line. For example:

```console
$ hs project show --json
{"pid": 123456789012345, "state": "READY", ...}
```

**Commands with different output formats:**

- `hs chat watch --json` writes newline-delimited JSON (NDJSON) events while following a run. An already-idle Flow can return a snapshot instead.
- `hs flow dev --json` writes `hs.flow.ready` to stdout and stays in the foreground. `hs flow shell <session-id>` does not support `--json`.
- `hs auth login --no-browser --json` first writes one `hs.login_url` event (`url`, `port`) to stdout, waits for browser approval, then prints a separate login result. Read the event before parsing the final document. If the remote browser cannot reach the callback, paste the complete redirected address into the waiting terminal, or privately finish with `hs auth login --code '<callback address>'`. Do not log or share the code.

**CLI errors in JSON mode** normally end stderr with an error document (it may span lines). Read stdout and stderr separately:

```json
{
  "error": {
    "code": "RATE_LIMITED",
    "message": "...",
    "retryable": true,
    "suggested_action": "retry",
    "next_command": "hs project show 123456789012345",
    "retry_after_ms": 42000
  }
}
```

- `suggested_action` is one of `login` · `topup` · `retry` · `null`
- `next_command` appears only when there is a command you can actually run, pid filled in
- `retry_after_ms` (`RATE_LIMITED`, `DAILY_LIMIT`, `RUN_CONCURRENCY_LIMIT`, and a retryable
  `PLAN_CONTINUATION_UNCERTAIN`) says how long before trying again helps
- Usage errors (unknown command, subcommand or option) are JSON too, with code `UNKNOWN_COMMAND` or
  `INVALID_INPUT` and exit code `2`
- `update: {latest, command}` is added to JSON objects (success and error) when a newer `hs` is
  known locally

`--json` output is never colored, even when standard error is a terminal.

## Exit codes

Anything other than `0` is a failure, so `!= 0` checks keep working.

| Code | Meaning |
|---|---|
| `0` | success (including `hs help`) |
| `1` | the command failed (see `error.code`) |
| `2` | usage error: no such command, subcommand or option — nothing was run |
| `4` | `hs make` only: the video or its export failed, or anything not listed below |
| `5` | remote commands: `--deadline` reached; `wait`: deadline before a state was obtained (`DEADLINE_EXCEEDED`); also make safety limits, stalls or no free task slot; inspect, then resume |
| `6` | out of credits, needs a membership, or today's limit is used up: `INSUFFICIENT_POINTS`, `VIP_REQUIRED`, `DAILY_LIMIT` (`error.retry_at` says when it resets) |
| `7` | a change may or may not have happened (`WRITE_OUTCOME_UNKNOWN`, `CREATE_OUTCOME_UNKNOWN`, `*_UNCERTAIN` that are not retryable): check state before retrying |
| `8` | a person has to sign in: `NO_CREDENTIAL`, `CREDENTIAL_EXPIRED`, `NOT_LOGGED_IN`, `CSRF_FAILED` |
| `9` | `ACCOUNT_RESTRICTED`: Huasheng has restricted this account; retrying will not help |
| `75` | temporary: `RATE_LIMITED`, `NETWORK_ERROR`, `RUN_CONCURRENCY_LIMIT`, `STREAM_IDLE`, `STREAM_INTERRUPTED`, `DOWNLOAD_TIMEOUT`, `CLIP_BUSY`, `CALL_BUDGET_EXHAUSTED` (not sent), a retryable `HTTP_ERROR`, `NOT_LOGGED_IN` after hs renewed the session, and `*_UNCERTAIN` with both `retryable:true` and `suggested_action: retry` — prefer the supplied resume command; otherwise retry the failed operation later (after `retry_after_ms` when given) |
| `130` | Ctrl-C stopped local waiting (`INTERRUPTED`); the server task was not cancelled |
| `143` | SIGTERM stopped local waiting (`INTERRUPTED`); the server task was not cancelled |

`retryable: true` on other codes (for example `UPLOAD_FAILED` or `URL_UNREACHABLE`) means trying
again may help, but its exit code stays `1` (`4` in `hs make`).

## Error object shape

Every error on standard error carries:

```typescript
{
  code: string;
  message: string;
  retryable: boolean;
  suggested_action: "login" | "topup" | "retry" | null;
  next_command?: string;        // The complete command to continue; pid filled in; absent when none
  retry_after_ms?: number;       // How long before trying again helps (RATE_LIMITED, DAILY_LIMIT, etc.)
  request?: Record<string, unknown>; // optional diagnostics; no guaranteed keys
}
```

`request` is for internal diagnostics and may be absent; scripts should not depend on it.

## Tasks and resuming

When a command returns a `task` field, it is a string
that names that work, such as `export:<task_id>`, `video:<run_id>`, `run:<run_id>`, `op:<id>` or
`flow:<task_id>`. Pass it unchanged to `hs task wait <task>` or `hs task stop <task>`.

```bash
hs task wait export:<task_id> --deadline 60 --json
hs task stop run:<run_id>
```

`hs task wait <task>` only reads. A task still running at the deadline is a normal result
(`timed_out: true`, `still_running: true`, exit 0). `needs_action: true` means waiting longer will
not help: review its `next_command` before acting.

## Running many videos

One driver can run many videos in parallel, naming each with `--pid`:

```bash
export HS_PID_REQUIRED=1
hs project create --script @a.txt --json
hs wait --pid 123456789012345 --deadline 60 --json
```

- Set `HS_PID_REQUIRED=1`. Without it a missing `--pid` falls back to the video remembered by
  `hs use`, which in a batch quietly aims the command at the wrong video.
- hs coordinates requests for the same account. They can still fail when quotas or the wait budget are exhausted. `HS_RATE_LIMIT_WAIT` caps the wait (default 900 seconds).
- Today's new-video allowance (`DAILY_LIMIT`) and the credit balance are shared by every video.

See `hs help batch` for the complete guide.

## Environment variables

| Variable | Meaning |
| :--- | :--- |
| `HS_CREDENTIALS_FILE=<path>` | Where your sign-in is saved. Default `~/.hs/credentials.json` |
| `HS_STATE_FILE=<path>` | Where `hs use` keeps its pid. Default `~/.hs/state.json` |
| `HS_PID_REQUIRED=1` | Ignore the remembered pid: project-scoped commands need an explicit video ID |
| `HS_PROGRESS=1` | Emit versioned `hs.progress` JSON events on stderr: make progress, and waits over 5s for the account's allowance in any command |
| `HS_RATE_LIMIT_WAIT=<secs>` | How long a command waits for the account's allowance. Default 900; `0` fails at once with `RATE_LIMITED` |
| `NO_COLOR=1` or `--no-color` | Plain text. Already the case when output is not a terminal |

See `hs help env` for the complete list.

## `hs make` guarantees

- When a **new** video is created or recovered, `hs make --json` emits `hs.created` on **stderr**, with `pid` and `resume`, independent of `HS_PROGRESS=1`. Resuming with an existing `--pid` does not create it again. Without `--json`, the creation notice is human-readable, not a JSON event.
- If export begins and stderr emits `hs.export_started`, save the newer `resume`: follow that export task rather than remaking the video or submitting another export. Standalone `hs export --no-wait --json` instead returns the task receipt as the final result on **stdout**.
- In JSON mode stdout contains the final result or is empty. For an early failure inspect stderr for `error` and any `pid` and `resume`. Once you have a pid, do not repeat the original creation command. If creation is uncertain and you have no pid, inspect `hs project ls` first.
- Exit `5` does not always mean a timeout. For `FLOW_INPUT_REQUIRED`, act on `error.next_command` to answer the question or handle the card **before** running `resume`. For a deadline, stall, lack of task slots or safety cap, inspect the project and limits before deciding to resume.

With no visible change, `hs make` stops with `MAKE_STALLED` after `--stall-timeout` (default 1800 seconds; 0 disables this check). Live progress can extend that window, but never beyond 3× `--stall-timeout` since the last visible change. This is distinct from the total `--deadline`.

## Control-flow rules

1. Do not rely on a confirmation prompt. Commands marked "spends/publishes/deletes" in `hs help
   commands` can spend credits, go public or delete for good: check with the person **before**
   running them. Where supported, `--estimate` shows the price and changes nothing.
2. `applied: false` means a clip operation is still running, not that it failed; inspect its `next_command` before acting.
3. `timed_out: true` from `hs wait` or `hs task wait <task>` means call it again.

See `hs help json`, `hs help errors`, and `hs help batch` for additional examples.
