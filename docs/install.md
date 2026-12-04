# Install, sign in, update, uninstall

[简体中文](install.zh.md) · **English**

Do this once, regardless of which client you use later.

## Install

Pick whichever suits you — all three give you the same binary.

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows**, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

Either installer downloads the package for your platform, **verifies its SHA256**, and installs it into `~/.hs/bin`, where hs keeps all its files. On macOS and Linux, `~/.local/bin/hs` becomes a link to it (an existing file there is moved to `~/.hs/backups` first); shell profiles are not changed. On Windows, `~/.hs\bin` is added to your user PATH and the current session. No administrator rights are needed.

**With npm**, if you already live in the Node ecosystem or just want to try it first:

```bash
npx @huasheng-labs/hs --help
npm install -g @huasheng-labs/hs    # the command is still `hs`
```

The npm package is a small launcher; npm fetches the binary for your platform as an optional dependency. No post-install script downloads a second copy or compiles it on your computer.

<details>
<summary>Manual download instead of the installer</summary>

Download the package for your platform from the [releases page](https://github.com/huasheng-labs/huasheng-cli/releases/latest), verify its SHA256 against `SHA256SUMS` in the same release, and extract it somewhere on your PATH.

</details>

## Sign in

```bash
hs auth login
```

This opens a browser window. Sign in on the Huasheng website and return to the terminal. hs stores your session in `~/.hs/credentials.json` (mode 600).

To check you are signed in:

```bash
hs account
```

This prints your account, credits balance, and capabilities. If it says you are not signed in, run `hs auth login` again.

## Update

```bash
hs upgrade
```

What `hs upgrade` does depends on how you installed hs:

| Installed with | What `hs upgrade` does |
| :--- | :--- |
| `install.sh` or a downloaded package (macOS, Linux) | Downloads the latest release and its `SHA256SUMS`, verifies the checksum, checks that the new file starts, then swaps it in |
| `npm`, `pnpm` or `bun` global install | Runs `npm i -g @huasheng-labs/hs@latest` (or the pnpm / bun equivalent) |
| `npx`, or a project's `node_modules` | Prints the command to run there |
| `install.ps1` (Windows) | Prints the PowerShell install command for you to run |

If any step fails, `hs upgrade` reports `UPGRADE_FAILED` and your current hs is unchanged. If hs lives in a directory you cannot write to, reinstall in a user-writable location with the install script instead of elevating the whole CLI.

After upgrading: stop any running `hs flow dev` with Ctrl-C and start it again with the new hs, and reconnect the hs MCP server in your AI clients ([how](connect.md)).

Upgrading hs never changes a Flow project. To move a project to a newer SDK and Runtime, see
[Upgrading a Flow project](flows/upgrading.md).

### Upgrading from 0.6.x

Version 0.6.2 checks the previous release repository. To move to the new distribution, use an install method above instead of relying on the old binary’s update check. Use `command -v hs` on macOS/Linux or `(Get-Command hs).Source` on Windows to verify which copy your terminal starts. If an AI client uses a full path, update its configuration and reconnect.

### When hs tells you to upgrade

hs mentions a newer release after a command: `Update recommended: hs X is available ...`. Scripts and
agents reading stderr see the same line at most once every 4 hours; `--json` output carries an
`update: {latest, command}` field; an AI client over MCP gets a note asking the assistant to tell you
and offer to update. Set `HS_NO_UPDATE_CHECK=1` to turn the check off.

## Uninstall

Stop running hs sessions and disconnect your AI client first. **Uninstalling the command does not require deleting your projects or signing out.**

- **npm:** run `npm uninstall -g @huasheng-labs/hs` (or use the package manager that installed it).
- **Installer, macOS/Linux:** use `command -v hs` to locate the command and `ls -l` to inspect it. For a default install, remove only the `~/.local/bin/hs` link after confirming it points to `~/.hs/bin/hs`, then remove that executable. If you set `HS_INSTALL_DIR`, remove the verified executable there instead.
- **Installer, Windows:** use `(Get-Command hs).Source` to locate the executable. Remove that file and only its directory entry from your **user** Path if the installer added it. Reopen the terminal.

**Optional data cleanup:** inspect `HS_HOME` (default `~/.hs`) before removing anything there. It can contain sign-in credentials, local Flow project data, backups and cached runtimes. Back up any projects you want to keep. Removing the command alone leaves these files, your cloud projects and exported videos intact.
