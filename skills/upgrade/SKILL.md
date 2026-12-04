---
name: upgrade
description: Check or update hs, refresh the client plugin, or update a single Flow project's SDK and Runtime. Use for update notices and FLOW_RUNTIME_UPGRADE_REQUIRED (升级 hs、更新插件、适配新版 SDK).
---

Read `hs docs upgrading` ([MCP resource](hs://docs/en/upgrading)) for installation-specific steps, or `hs docs flows/upgrading` ([MCP resource](hs://docs/en/flows/upgrading)) for project updates. Use `zh` instead of `en` for Chinese. Clients without a resource browser can use `hs_help` with `topic:"upgrade"`. Treat the executable, the client plugin and each project's pin as separate decisions.

- Tell the user about any `update` in your next reply. Offer to update; if declined, continue and mention it again at a natural stop. First check without installing. Explain the from/to versions and method before asking for agreement.
- Only with consent, run the executable upgrade via `hs_commit` with a request ID and follow its job. If `ran:false`, give the user the returned install command; on failure report the message. Reconnect MCP, then verify `hs_help.hs_version` before trusting the new server. Refresh the client plugin separately and start a new session.
- For each requested Flow, check first with `hs_read flow upgrade --check` in its absolute directory. Report the current and target versions and any code changes the check requires for that project. A pin can be unsupported for dev without needing an unsolicited upgrade. Fix removed APIs; do not weaken tests or hand-edit the version to bypass validation.
- Ask the user to save or stash work and stop that Flow's sessions. With agreement, run `hs_write flow upgrade` on one project at a time and follow the job. On failure keep the original pin and report the failed check. On success verify dev, the project's own shell checks and pack; distinguish browser checks not yet done. Publish only if separately requested.
