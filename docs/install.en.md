# Install, sign in, update, uninstall

[简体中文](install.md) · **English**

Install hs on the computer where your assistant runs. Sign in once, then [connect your AI client](connect.en.md). After that you can ask for a video in chat; you do not need to enter each command yourself.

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

Either installer downloads the package for your platform, **verifies its SHA256**, and installs it into `~/.hs/bin`. On macOS and Linux, `~/.local/bin/hs` becomes a link to it (an existing file there is moved to `~/.hs/backups` first); shell profiles are not changed. On Windows, `~/.hs\bin` is added to your user PATH and the current session. No administrator rights are needed.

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

This opens a browser window. Approve the Bilibili sign-in and return to the terminal. hs stores your session in `~/.hs/credentials.json` (mode 600).

To check you are signed in:

```bash
hs account
```

This prints your account, credits balance, and capabilities. If it says you are not signed in, run `hs auth login` again. Once the account is right, [try the read-only connection check](connect.en.md#check-the-connection) in your assistant.

## Update

```bash
hs upgrade --check   # compare installed and latest release versions without installing
hs upgrade           # update when ready
```

A standalone macOS or Linux install verifies the new binary before replacing it. A global package-manager install updates through its package manager. If hs prints an install command instead (for example, with npx or the Windows installer), run that command.

After updating, restart any running `hs flow dev` sessions and [reconnect MCP in your AI client](connect.en.md#keep-it-current). Updating hs does not change [a Flow project's SDK or Runtime](flows/upgrading.en.md).

## Uninstall

Stop running hs sessions and disconnect your AI client first. **Uninstalling the command does not require deleting your projects or signing out.**

- **npm:** run `npm uninstall -g @huasheng-labs/hs` (or use the package manager that installed it).
- **Installer, macOS/Linux:** use `command -v hs` to locate the command and `ls -l` to inspect it. For a default install, remove only the `~/.local/bin/hs` link after confirming it points to `~/.hs/bin/hs`, then remove that executable. If you set `HS_INSTALL_DIR`, remove the verified executable there instead.
- **Installer, Windows:** use `(Get-Command hs).Source` to locate the executable. Remove that file and only its directory entry from your **user** Path if the installer added it. Reopen the terminal.

**Optional data cleanup:** inspect `HS_HOME` (default `~/.hs`) before removing anything there. It can contain sign-in credentials, local Flow project data, backups and cached runtimes. Back up any projects you want to keep. Removing the command alone leaves these files, your cloud projects and exported videos intact.
