# Sign-in, privacy, and system requirements

[hs overview](overview.en.md)　·　[简体中文](security.md)

For installation and usage paths, see the [main README](../README.en.md).

## Sign-in and local files

`hs auth login` opens Bilibili's authorization page. Passwords, SMS codes, and risk checks stay in
the browser; `hs` never receives your password. On a machine without a browser, `hs auth login
--no-browser` lets you approve on another device and paste back the address the browser lands on.
Paste the callback address only into your waiting terminal, never into a chat. With [a connected assistant](connect.en.md#check-the-connection), approve its sign-in link in your own browser; never send it a password, cookie or credentials file.

| File | Contents | Notes |
| :--- | :--- | :--- |
| `~/.hs/credentials.json` | Sign-in credentials (mode `0600`) | Shared by CLI and MCP clients using this credentials path; removed by `hs auth logout` |
| `~/.hs/device.json` | A random-looking device id sent with sign-in, renewal and sign-out (mode `0600`) | Kept so the id stays the same when a container is rebuilt |
| `~/.hs/state.json` | Current pid and resume state | Contains no credentials; survives `hs auth logout` |
| `~/.hs/state.json.workflow.sqlite` | Per-project recovery records for `hs make` and answers (which submission is pending or accepted, repair counts) | Contains no credentials; prevents duplicate submissions after a restart |
| `~/.hs/state.json.requests.sqlite` | Request diagnostics: method, path, pid, run id, status and error codes, timing | Never stores request bodies, cookies or headers; keeps the latest 100,000 events; `HS_DIAGNOSTICS=0` turns it off. Stays on this machine |

Use `HS_CREDENTIALS_FILE` and `HS_STATE_FILE` to change these paths in CI or containers.

## Network and observable metadata

`hs` uses Huasheng for video work and Bilibili for sign-in and video submission. It has no separate telemetry channel. At most once an hour, the CLI or the assistant’s MCP server checks the latest release number on GitHub (`api.github.com`, `github.com`) and the npm registry (`registry.npmjs.org`, `registry.npmmirror.com`). Its `User-Agent` identifies the hs version. The check can notify you of an update but never installs one.

For a standalone macOS/Linux install, `hs upgrade` selects the highest GitHub release that has both the package and `SHA256SUMS`, and verifies the binary before replacing hs. Other [installation methods](install.en.md#update) use the package manager or print a command.

The checksum only protects against a broken or incomplete download. `SHA256SUMS` comes from the same
place as the package: with `HS_BASE_URL` pointing at a mirror, that mirror supplies both, so a
tampered mirror can serve a matching package and checksum. Releases are not signed yet; only point
`HS_BASE_URL` at a mirror you trust.
`HS_NO_UPDATE_CHECK=1` disables the check.
Normal requests include version, CLI/MCP mode, platform, and command name in `User-Agent`; they do
not include scripts, titles, pids, filenames, or footage contents. It looks like this:

```text
hs/<version> (cli; darwin-arm64; project create)
hs/<version> (mcp; darwin-arm64; project create)
```

Before giving an assistant a script, recording or footage to upload, confirm which files it may send to Huasheng. Exporting an MP4 is not permission to post it to Bilibili. Get separate approval for a [public video submission](videos/export-and-publish.en.md) or [publishing a Flow](flows/publishing.en.md), and before spending credits or deleting a project. Client permission prompts are not guaranteed.

## Sign out

**Delegate to AI**: send this to an assistant connected to hs:

```text
I want to sign out of the Huasheng CLI (hs).
First run hs auth status and tell me which account is signed in;
run hs auth logout only after I confirm.
I understand the CLI and every connected AI client
will need to sign in again.
```

**Do it yourself**:

```bash
hs auth status
hs auth logout
```

`hs auth logout` removes the local credentials and attempts to revoke the session. The CLI and every MCP client using the same credentials path are signed out. If credentials leaked, secure your account through Bilibili’s account security settings as well.

## Requirements

- macOS 11 or later (Apple Silicon or Intel)
- Linux with glibc 2.31 or later
- Windows 10 or later, x64; Windows on ARM uses x64 emulation
