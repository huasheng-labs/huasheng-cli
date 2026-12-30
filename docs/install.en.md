# Install, sign in, update, uninstall

[hs overview](overview.en.md)　·　[简体中文](install.md)

Install hs on the computer where your assistant runs. Sign in once, then [connect your AI client](connect.en.md). After that you can ask for a video in chat; you do not need to enter each command yourself. You can hand each step below to an assistant or do it in a terminal yourself.

## Install

hs supports x64 and ARM64 on macOS, glibc Linux and Windows. Version 0.7.11 adds native Linux ARM64 and Windows ARM64 packages. Linux and Windows ARM64 support the CLI, MCP and cloud Flows. The installer does not provide a managed local Flow engine on these platforms.

**Delegate to AI**: send this to your AI assistant (DeepSeek Harness, Codex, Claude Code, Cursor or another):

```text
Please install the Huasheng CLI (hs) and connect it to yourself.
Run the command for this system:

macOS / Linux: curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
Windows PowerShell: irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
Windows CMD: powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"

Then run hs docs read connect
and follow it to connect hs to the client you are running in
(DeepSeek Harness, Claude Code, Codex and others);
tell me if I need to start a new session.
Next run hs auth login and give me the sign-in address
so I can approve it in my browser.
Finally run hs account to check my account and credit balance.
Do not create any video or spend credits in this step.
```

The assistant tells you whether to start a new session and hands you the sign-in address. Only you can approve the sign-in, in your own browser.

**Do it yourself**: pick whichever suits you — all three give you the same binary.

**macOS / Linux**

```bash
curl -fsSL https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.sh | sh
```

**Windows**, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex
```

**Windows**, in CMD:

```bat
powershell -NoProfile -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/huasheng-labs/huasheng-cli/main/install.ps1 | iex"
```

Either installer downloads the package for your platform, **verifies its SHA256**, and installs it into `~/.hs/bin`. On macOS and Linux, `~/.local/bin/hs` becomes a link to it (an existing file there is moved to `~/.hs/backups` first); shell profiles are not changed. On Windows, `~/.hs\bin` is added to your user PATH and the current PowerShell session; after installing from CMD, open a new CMD window to run `hs`. No administrator rights are needed.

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

**Delegate to AI**: send this to an assistant connected to hs:

```text
Please sign me in to the Huasheng CLI (hs):
use the hs_login tool or run hs auth login,
and give me the sign-in address so I can approve it in my browser.
Do not ask me for a password, cookie or callback address.
Once I have approved, run hs account
and tell me my account and credit balance.
If this computer has no browser (a remote server or a container),
tell me to run hs auth login --no-browser in its terminal myself.
```

**Do it yourself**:

```bash
hs auth login
```

This opens a browser window. Approve the Bilibili sign-in and return to the terminal. hs stores your session in `~/.hs/credentials.json` (mode 600).

On a computer without a browser (SSH, a cloud server, a container), run `hs auth login --no-browser`: open the address it prints on any device with a browser, approve, then paste the `127.0.0.1…/callback?code=…` address the browser lands on back into the waiting terminal. See [Sign-in and local files](security.en.md#sign-in-and-local-files).

To check you are signed in:

```bash
hs account
```

This prints your account, credits balance, and capabilities. If it says you are not signed in, run `hs auth login` again. Once the account is right, [try the read-only connection check](connect.en.md#check-the-connection) in your assistant.

## Update

**Delegate to AI**: send this to an assistant connected to hs:

```text
Please check whether my Huasheng CLI (hs) is up to date:
run hs upgrade --check and tell me
the installed and latest versions.
Do not install anything yet.
Run hs upgrade only after I agree;
if it prints an install command for me to run,
give me that command exactly.
After updating, tell me how to reconnect your hs MCP connection,
and check the version again once it is reconnected.
```

**Do it yourself**:

```bash
hs upgrade --check   # compare installed and latest release versions without installing
hs upgrade           # update when ready
```

A standalone macOS or Linux install verifies the new binary before replacing it. A global package-manager install updates through its package manager. If hs prints an install command instead (for example, with npx or the Windows installer), run that command.

After updating, restart any running `hs flow dev` sessions and [reconnect MCP in your AI client](connect.en.md#keep-it-current). Updating hs does not change [a Flow project's SDK or Runtime](flows/upgrading.en.md).

## Uninstall

**Delegate to AI**: send this to your assistant:

```text
Please uninstall the Huasheng CLI (hs),
but do not delete my projects or anything in ~/.hs.
Run hs docs read install first and read its Uninstall section.
Work out how hs was installed (npm or the install script),
list the files you would delete
and the PATH entry you would change,
and wait for my approval before deleting anything.
Also tell me how to disconnect hs
from the client you are running in.
```

**Do it yourself**: stop running hs sessions and disconnect your AI client first. **Uninstalling the command does not require deleting your projects or signing out.**

- **npm:** run `npm uninstall -g @huasheng-labs/hs` (or use the package manager that installed it).
- **Installer, macOS/Linux:** use `command -v hs` to locate the command and `ls -l` to inspect it. For a default install, remove only the `~/.local/bin/hs` link after confirming it points to `~/.hs/bin/hs`, then remove that executable. If you set `HS_INSTALL_DIR`, remove the verified executable there instead.
- **Installer, Windows:** use `(Get-Command hs).Source` to locate the executable. Remove that file and only its directory entry from your **user** Path if the installer added it. Reopen the terminal.

**Optional data cleanup:** inspect `HS_HOME` (default `~/.hs`) before removing anything there. It can contain sign-in credentials, local Flow project data, backups and cached runtimes. Back up any projects you want to keep. Removing the command alone leaves these files, your cloud projects and exported videos intact.
