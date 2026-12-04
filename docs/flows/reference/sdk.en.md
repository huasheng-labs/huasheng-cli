# Flow SDK reference

[简体中文](sdk.md) · **English**

**Existing Flow? Read its own SDK first.** Check `sdkVersion` and `runtimeVersion` in `flow.runtime.json`. In `node_modules/huasheng-flow-sdk/`, read `docs/` and follow the package manifest's `types` entry. The released SDK uses `dist/index.d.ts`, `dist/project-snapshot.d.ts` and `dist/mt-project.d.ts`. Updating hs does not change your project.

When asking a coding assistant to add a capability, request the installed SDK version, the declaration it will call, and the file it plans to change. For example, before adding narration, have it show where the voice and audio duration come from. A proposed signature is not evidence; check it against the installed declaration and type-check the implementation.

## Reference for new projects

The [version and checksums](sdk/source.json) identify the SDK archive used by this hs. Choose the reference for your task:

| Task | Reference |
|---|---|
| Build and test a Flow | [Author handbook](sdk/DEVELOPMENT.en.md) · [中文](sdk/DEVELOPMENT.md) |
| Implement plugin tools and resources | [Plugin specification](sdk/PLUGIN-SPEC.en.md) · [中文](sdk/PLUGIN-SPEC.md) |
| Describe the video in the editor | [Snapshot contract](sdk/PROJECT-SNAPSHOT.en.md) · [中文](sdk/PROJECT-SNAPSHOT.md) |
| Look up SDK function signatures | [Exported types](sdk/index.d.ts) |

The English plugin and snapshot specifications are [translations](sdk/translations.json) of the pinned Chinese specifications. An MCP-only client can read the English handbook via `hs_help` with `topic:"sdk"`. For shorter examples, see the [snapshot guide](../snapshot.en.md) and [project guide](../project.en.md).

To update a project, run `hs flow upgrade --check` in its directory to see the recommended SDK and Runtime. See [Upgrading a Flow project](../upgrading.en.md) for the next steps.
