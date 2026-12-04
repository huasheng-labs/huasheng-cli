# Flow SDK reference

[简体中文](sdk.zh.md) · **English**

**Existing Flow? Read its own SDK first.** Check `sdkVersion` and `runtimeVersion` in `flow.runtime.json`. In `node_modules/huasheng-flow-sdk/`, read `docs/` and follow the package manifest's `types` entry. The released SDK uses `dist/index.d.ts`, `dist/project-snapshot.d.ts` and `dist/mt-project.d.ts`. Updating hs does not change your project.

## Reference for new projects

The [version and checksums](sdk/source.json) identify the exact archive selected by this hs and its source commit. The [English handbook](sdk/DEVELOPMENT.en.md) ([中文](sdk/DEVELOPMENT.md)), [plugin specification (中文)](sdk/PLUGIN-SPEC.md), [snapshot contract (中文)](sdk/PROJECT-SNAPSHOT.md) and [exported types](sdk/index.d.ts) are from that release, not the latest SDK working tree. An MCP-only client can read the English handbook via `hs_help` with `topic:"sdk"`.

SDK 0.6.24 ships the handbook in both languages; its specification and snapshot contract ship in Chinese. For that same version, read the [English plugin specification](sdk/PLUGIN-SPEC.en.md) and [English snapshot contract](sdk/PROJECT-SNAPSHOT.en.md) here. These later translations are checked against the pinned originals; the [translation record](sdk/translations.json) is separate from the original archive inventory. For a different SDK, look for `PLUGIN-SPEC.en.md` and `PROJECT-SNAPSHOT.en.md` **in that version's docs**. Do not substitute a translation from a later release. The [snapshot guide](../snapshot.md) and [project guide](../project.md) introduce these contracts in English.

## Migration notes

Use `hs flow upgrade --check` in the Flow directory to see the steps between the current and proposed versions. The [0.6](sdk/MIGRATION-0.6.md), [0.5](sdk/MIGRATION-0.5.md) and [0.4](sdk/MIGRATION-0.4.md) notes here come from the archive or its recorded source commit; SDK 0.6.24 does not include them in its installed package. The corresponding English translations are available here: [0.6](sdk/MIGRATION-0.6.en.md), [0.5](sdk/MIGRATION-0.5.en.md) and [0.4](sdk/MIGRATION-0.4.en.md). See [upgrading a Flow](../upgrading.md) before changing the pin.
