# Upgrading

[hs overview](overview.en.md)　·　[简体中文](upgrading.md)

**Delegate to AI**: send this to an assistant connected to hs:

```text
Check whether the Huasheng CLI (hs) you are using is the latest:
run hs upgrade --check and tell me
the installed and recommended versions.
Do not install anything yet.
Update only after I agree;
if it gives an install command for me to run,
give me that command exactly.
After updating, tell me how to reconnect your MCP connection
or refresh the plugin, and check hs_version once reconnected.
If I have a Flow project, also run hs flow upgrade --check
in its directory and only report the result;
do not change the project.
```

The assistant can compare versions with `hs_read` (`upgrade --check`). If you approve installation, it uses `hs_commit` and follows the job. If hs returns a manual install command, run that command yourself. Reconnect the client and compare `hs_help`’s `hs_version` with `hs --version` in your terminal. A mismatch means the client is still running the old process or starts a different executable.

**Do it yourself**: three things upgrade separately:

| What | How to upgrade |
|---|---|
| **hs itself** | Run `hs upgrade --check` to compare versions, then `hs upgrade` to [update hs](install.en.md#update) |
| **Your AI client's plugin or MCP connection** | [Reconnect MCP or refresh the plugin](connect.en.md#keep-it-current) |
| **A Flow project's SDK and Runtime** | In the Flow directory, run `hs flow upgrade --check` before [updating the project](flows/upgrading.en.md) |

Upgrading hs never changes a Flow project. Each project keeps its pinned SDK and Runtime versions until you upgrade it.
