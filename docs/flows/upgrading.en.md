# Upgrading a Flow project

[简体中文](upgrading.md) · **English**

Updating [hs](../install.en.md#update) does not update your Flow. In the Flow directory, check the SDK and Runtime versions your project uses against those recommended by your installed hs:

```bash
hs flow upgrade --check
```

This starts no engine and changes no project files. The report tells you whether the project is up to date and flags changes that may require code edits. Add `--json` for scripts.

Give the check report to your coding agent before changing versions: “Compare the current and target pins. For each reported migration, locate an affected call in our source, or explain why it does not apply. Propose a regression check; do not change dependencies yet.” Expect file locations and behaviors to retest, not just two version numbers. After upgrading, verify any changed signatures against the newly installed SDK declarations.

If you want the update, save your work and stop every `hs flow dev` session for this project. Then run:

```bash
hs flow upgrade
```

hs installs dependencies, type-checks, builds and loads the plugin in a temporary copy. It updates the project files only after validation succeeds. If validation fails, fix the reported issue and retry.

Run `hs flow dev` and test the Flow on the page. Stop the session, then run `hs flow pack` to verify the package. A local upgrade does not publish anything; [publish a new Flow version](publishing.en.md) when you are ready.
