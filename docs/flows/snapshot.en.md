# Project snapshot

[Flow guide](../flows.en.md)　·　[简体中文](snapshot.md)

The editor reads the project timeline through `getSnapshot()`. Keep this method read-only so that refreshing the page never regenerates audio or visuals.

If chat reports success but the editor looks unchanged, check that results were saved, a refresh was triggered and the snapshot passed validation. Find the fields in the project’s `node_modules/huasheng-flow-sdk/docs/PROJECT-SNAPSHOT.md`.

[Progressive previews, subtitles and script text](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/snapshot.en.md) · [Develop a Flow with hs](../flows.en.md)
