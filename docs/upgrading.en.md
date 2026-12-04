# Upgrading

[简体中文](upgrading.md) · **English**

> “Check whether my assistant is using the latest hs. Tell me the installed and recommended versions; don’t install anything yet.”

The assistant can compare versions with `hs_read` (`upgrade --check`). If you approve installation, it uses `hs_commit` and follows the job. If hs returns a manual install command, run that command yourself. Reconnect the client and compare `hs_help`’s `hs_version` with `hs --version` in your terminal. A mismatch means the client is still running the old process or starts a different executable.

Three things upgrade separately:

| What | How to upgrade |
|---|---|
| **hs itself** | Run `hs upgrade --check` to compare versions, then `hs upgrade` to [update hs](install.en.md#update) |
| **Your AI client's plugin or MCP connection** | [Reconnect MCP or refresh the plugin](connect.en.md#keep-it-current) |
| **A Flow project's SDK and Runtime** | In the Flow directory, run `hs flow upgrade --check` before [updating the project](flows/upgrading.en.md) |

Upgrading hs never changes a Flow project. Each project keeps its pinned SDK and Runtime versions until you upgrade it.
