# Upgrading a Flow project

[简体中文](upgrading.md) · **English**

How to review migration notes, change code and retest during an upgrade is covered by the guide in the huasheng-flows repository:

<https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/upgrading.en.md>

## hs commands

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Check whether the Flow in [project path] needs an upgrade: run hs flow upgrade --check and tell me the pinned SDK and Runtime versions, the recommended versions and the migration notes, marking anything that needs code changes. Only check; do not change the project. After I agree, save your work, stop every hs flow dev session for this project, then run hs flow upgrade. When it succeeds, start hs flow dev so I can try it on the page, then run hs flow pack to check the package. Do not publish.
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

Run `hs flow dev` and test the Flow on the page. Stop the session, then run `hs flow pack` to verify the package. A local upgrade does not publish anything; [publish a new Flow version](publishing.en.md) when you are ready.
