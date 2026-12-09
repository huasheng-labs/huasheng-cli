# Connect an AI client

[简体中文](connect.md) · **English**

Install hs and run `hs auth login` first ([Install](install.en.md)). The client starts `hs mcp serve`
itself whenever it needs Huasheng; you never keep that command running. The client and CLI share a sign-in when they run as the same user with the same hs credentials location.

Choose one setup below for your client, open a new chat, then [check the connection](#check-the-connection) before starting a video.

## Let the assistant connect itself

**Delegate to AI**: once hs is installed, send this to the assistant you want to connect:

```text
Please connect the Huasheng CLI (hs) to yourself. First work out which client you are running in: in DeepSeek Harness, install the Huasheng plugin github:huasheng-labs/dsh-huasheng; in Claude Code or Codex, install the plugin; in any other client, configure only the MCP server (command hs, arguments mcp serve). Do not install both the plugin and the MCP server; hs docs read connect has the steps. If hs cannot be found, use its full path (~/.hs/bin/hs on macOS and Linux, %USERPROFILE%\.hs\bin\hs.exe on Windows). Then tell me which configuration you changed and whether I need to start a new session. In the new session, run a read-only connection check and do not create or change anything.
```

If hs is not installed yet, use the prompt in [Install](install.en.md#install); it connects and signs in as well.

**Do it yourself**: choose the plugin or MCP only from the table below, then follow the section for your client.

## Plugin or MCP only

| | Plugin | MCP only |
| :--- | :--- | :--- |
| **What you get** | The hs MCP server, plus instructions that tell the assistant how to make a video, use a published Flow, build a Flow, and run an upgrade | The hs MCP server. The same guidance is available through the `hs_help` tool |
| **Clients** | DeepSeek Harness, Claude Code, Codex | Any client that runs a local stdio MCP server |
| **Good for** | Developing Flows, and assistants that benefit from step-by-step guidance | Making and editing videos, and clients without plugin support |

Use one in each client. Installing both gives the assistant two identical sets of Huasheng tools.

The plugin starts `hs` from your `PATH`. If the client cannot find it, restart the client (an app
opened before you installed hs does not see the new `PATH`), or use MCP only with the absolute path (expand the home directory yourself):
`~/.hs/bin/hs` on macOS and Linux, `%USERPROFILE%\.hs\bin\hs.exe` on Windows.

## DeepSeek Harness

DeepSeek Harness (DSH) connects through Huasheng's DSH plugin, [dsh-huasheng](https://github.com/huasheng-labs/dsh-huasheng). The plugin installs hs for you and adds a Huasheng panel on the right of DSH for plans, prices, progress and video previews.

In the DSH sidebar open Plugins → Add plugin, enter `github:huasheng-labs/dsh-huasheng`, install it, then restart DSH. Afterwards tell the assistant to sign in to Huasheng, or run `hs auth login` in a terminal. See [dsh-huasheng](https://github.com/huasheng-labs/dsh-huasheng) for usage, spending rules and troubleshooting.

## Claude Code

### Plugin

```bash
claude plugin marketplace add huasheng-labs/huasheng-cli
claude plugin install huasheng@huasheng
claude plugin list
```

Start a new session and describe what you need.
See the [Claude Code plugin documentation](https://code.claude.com/docs/en/plugin-marketplaces).

### MCP only

```bash
claude mcp add --scope user huasheng -- hs mcp serve
claude mcp list
```

Start a new session and type `/mcp` to see the connection.

## Codex

### Plugin

```bash
codex plugin marketplace add huasheng-labs/huasheng-cli
codex plugin add huasheng@huasheng
codex plugin list
```

Start a new session and describe what you need. If your Codex has no `codex plugin` command,
use MCP only.

### MCP only

```bash
codex mcp add huasheng -- hs mcp serve
codex mcp list
```

Check the configuration with `codex mcp list`, then verify a tool call in a new session.

## Cursor

Add `huasheng` under `mcpServers` in `~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json`
in one project:

```json
{
  "mcpServers": {
    "huasheng": {
      "command": "hs",
      "args": ["mcp", "serve"]
    }
  }
}
```

Open Cursor's MCP settings, enable `huasheng`, and check that its tools are listed. See the
[Cursor MCP documentation](https://cursor.com/docs/context/mcp).

## VS Code and GitHub Copilot

```bash
code --add-mcp '{"name":"huasheng","type":"stdio","command":"hs","args":["mcp","serve"]}'
```

Or run **MCP: Open User Configuration** from the Command Palette and add the server under
`servers`:

```json
{
  "servers": {
    "huasheng": {
      "type": "stdio",
      "command": "hs",
      "args": ["mcp", "serve"]
    }
  }
}
```

Accept the trust prompt, then check the Huasheng tools in an agent session. See the
[VS Code MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration).

## Claude Desktop and other stdio clients

**Claude Desktop:** download
[huasheng.mcpb](https://github.com/huasheng-labs/huasheng-cli/releases/latest/download/huasheng.mcpb),
open it, and select Install. Claude Desktop does not read your shell `PATH`, so the extension asks
for the full path to `hs`: `~/.hs/bin/hs`, or `%USERPROFILE%\.hs\bin\hs.exe` on Windows.

**Other clients:** any client that starts a local stdio server can run hs. Set the command to `hs`
(or its full path) and the arguments to `mcp` and `serve`. Clients that accept an `mcpServers` JSON
block take the Cursor snippet above unchanged.

`hs mcp serve` is a local process, not an HTTP address. Online products that only accept remote
HTTP MCP servers cannot connect to it.

## Check the connection

1. Check that `huasheng` is configured: the Plugins list in DSH, `claude mcp list`, `codex mcp list`, `/mcp` in Claude
   Code, or the client's MCP settings.
2. **Delegate to AI**: in a new chat, send this to the assistant to run a read that needs your account:

   ```text
   Use Huasheng to check my credit balance and list my three most recent videos with their titles and project IDs. If I have none, say so. Don't create or change anything.
   ```

   The assistant can do this with `hs_read` (`account` and `project ls --limit 3`). A balance and an empty list are a successful check for a new account. Seeing tools listed, or getting a version from `hs_help`, only verifies the local connection.
3. If a tool reports `NO_CREDENTIAL`, ask the assistant to sign you in — it calls `hs_login` and
   gives you a link to approve in your browser — or run `hs auth login` in a terminal and ask again.

**Do it yourself**: run `hs account` and `hs project ls --limit 3` in a terminal; the balance and videos should match what the assistant reported.

## Choose your next task

Once the connection works, send any of these to the assistant. To work in a terminal instead, read the page linked after each one.

### Make a standard video

```text
Use my script to draft a standard Huasheng storyboard: [your script]. If you are unsure of the steps, run hs docs read videos/standard first. Show me the plan and its quote, and wait for my approval before production. Tell me the project ID.
```

To do it yourself, see [Make a standard video step by step](videos/standard.en.md).

### Use a published Flow

```text
Find a published Flow for [kind of video, for example a narrated travel video]. List each one's name, ID and the input it needs. Let me choose before creating a project, and do not upload any files.
```

To do it yourself, see [Make a video with a Flow](videos/with-a-flow.en.md).

### Export a finished video

```text
Use project ID [project ID]. Check that the video is ready, then export an MP4 for me to review and give me the file path. Don't post it.
```

To do it yourself, see [Export and publish](videos/export-and-publish.en.md).

Keep the project ID (`pid`) and any task handle the assistant reports. After an interruption, give them to the next chat and ask what is already running before starting anything new. To build your own Flow rather than use one, see [Develop a Flow with hs](flows.en.md).

## What the agent can do

A plain stdio client exposes six tools. Use `hs_help` to check which entry accepts a command and its options in this connection.

| Tool | Use |
|---|---|
| `hs_read` | Read status or get a quote, such as `plan confirm --estimate`. Only use `--estimate` where the command supports it. |
| `hs_write` | Ordinary changes and local work, such as creating a video, editing clips or exporting. These are not necessarily undoable. |
| `hs_commit` | Spend credits, submit public content, delete permanently or replace hs. Obtain consent first; whether a prompt appears depends on the client's permissions. |
| `hs_help` | Look up usage, routing, guides and `hs_version`. |
| `hs_job` | Inspect, wait for or stop a local job started by this connection. Stopping does not undo writes already sent. |
| `hs_login` | On `pending: true`, have the user approve at `authorize_url`, then call `hs_login` again on the same connection to check the result. |

The command entries exclude `use`, `mcp serve` and `auth login`. `HS_MCP_TOOLSET=video` also excludes Flow authoring commands. Pass the canonical name in `command` and individual string tokens in `argv` (not a shell command). Project-scoped calls need an explicit video ID; give it once, preferably as `pid`, and an absolute `cwd` for commands that operate on a project directory. `hs_write` and `hs_commit` require `request_id`: reuse it with identical arguments for the same intended action on the same connection. Follow a running `job_id` with `hs_job`. `flow shell` takes a session ID and a finite `script`, not an interactive terminal. If the job finishes with an ongoing remote `task`, use `hs_read` with `task wait`; do not submit the work again.

Risk depends on the arguments: `plan confirm --estimate` is a read, approving that plan is a commit, and `chat send` with a file or URL attachment is also a commit. Do not auto-approve a whole server.

MCP Apps hosts can also show the model `hs_open_workbench`, `hs_preview_timeline` and `hs_choose_footage`. Internal card controls are app-only: they are not tools the model can call.

## Auto-approve reads only

Letting `hs_read` run without asking saves a click on every status check without authorizing a project change. Reads can still show private account or project data. Keep `hs_write` and `hs_commit` on ask.

**Delegate to AI**: send this to an assistant connected to hs:

```text
Please let the read-only Huasheng tool hs_read run without asking, and keep hs_write and hs_commit asking every time. First find this tool's exact name in your client (in Claude Code, check /permissions). Show me the configuration file and the change, and wait for my approval before editing it.
```

**Do it yourself**:

- **Claude Code:** add the tool to `permissions.allow` in `~/.claude/settings.json`. With the MCP
  server added as `huasheng` the name is `mcp__huasheng__hs_read`; `/permissions` shows the exact
  name, which differs when the server comes from the plugin.

  ```json
  { "permissions": { "allow": ["mcp__huasheng__hs_read"] } }
  ```

- **Other clients:** If per-tool approvals are supported, allow `hs_read` alone. Otherwise leave approval prompts enabled.

## Keep it current

**Delegate to AI**: after upgrading hs, send this to the assistant:

```text
I just upgraded the Huasheng CLI (hs). Tell me how to reconnect the huasheng MCP server in this client. If you are connected through the plugin, refresh it as the Keep it current section of hs docs read connect describes, and tell me whether I need a new session. After reconnecting, check hs_version with hs_help against the output of hs version in my terminal.
```

**Do it yourself**: after upgrading hs, reconnect the MCP server; until then the client keeps running the old version:

| Client | How to reconnect |
| :--- | :--- |
| Claude Code | Type `/mcp`, choose huasheng → Reconnect, or start a new session |
| Codex | Restart the client |
| Cursor, VS Code | Turn `huasheng` off and on in the MCP settings, or restart the client |
| Claude Desktop | Quit and reopen the app |

Then ask the assistant to call `hs_help` and confirm that `hs_version` is the new version.

Upgrading hs does not update an installed plugin; refresh it and start a new session:

```bash
# Claude Code
claude plugin marketplace update huasheng
claude plugin update huasheng@huasheng

# Codex
codex plugin marketplace upgrade huasheng
codex plugin remove huasheng@huasheng
codex plugin add huasheng@huasheng
```

See [Install, sign in, update, uninstall](install.en.md) for `hs upgrade`, and
[Security](security.en.md) for credential storage and network boundaries.
