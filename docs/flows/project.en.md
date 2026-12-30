# Flow project structure

[Flow guide](../flows.en.md)　·　[简体中文](project.md)

In the Flow root, check `huasheng-flow.json` for the Flow identity, `settings.json` for the main agent, `.mcp.json` for service entry points, `flow.runtime.json` for SDK and Runtime versions, and `flow.pack.json` for build and packaging rules if present.

Each `hs flow dev` session runs a frozen copy. Edit files in the source directory on your computer and restart dev to test the changes.

[Project layout and runtime directories](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/concepts/project.en.md) · [Develop a Flow with hs](../flows.en.md)
