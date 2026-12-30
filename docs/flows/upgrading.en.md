# Upgrading a Flow project

[Flow guide](../flows.en.md)　·　[简体中文](upgrading.md)

Run `hs version` to check your installed hs version. Read `sdkVersion` and `runtimeVersion` in the project’s `flow.runtime.json`. If your code needs changes, follow the [migration and regression testing guide](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/upgrading.en.md).

## hs commands

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Check whether the Flow in [project path] needs an upgrade:
run hs flow upgrade --check and tell me
the pinned SDK and Runtime versions,
the recommended versions and the migration notes,
marking anything that needs code changes.
Only check; do not change the project.
After I agree, save your work,
stop every hs flow dev session for this project,
then run hs flow upgrade.
After a successful upgrade, run hs flow dev
and give me the preview URL.
Once I finish testing, stop this dev session
and run hs flow pack to check the package.
Do not spend credits or publish.
```

**Do it yourself**: updating [hs](../install.en.md#update) does not update your Flow. In the Flow directory, check the SDK and Runtime versions your project uses against those recommended by your installed hs:

```bash
hs flow upgrade --check
```

This starts no engine and changes no project files. The report tells you whether the project is up to date and flags changes that may require code edits. Add `--json` for scripts.

If you want the update, save your work and stop every `hs flow dev` session for this project. Then run:

```bash
hs flow upgrade
```

hs installs dependencies, type-checks, builds and loads the plugin in a temporary copy. It updates the project files only after validation succeeds. If validation fails, fix the reported issue and retry.

Run `hs flow dev` and test the Flow on the page. Creating projects and chatting spend credits. Stop the session, then run `hs flow pack` to verify the package. A local upgrade does not publish anything; [publish a new Flow version](publishing.en.md) when you are ready.
