# SDK 0.4.0 migration guide

0.4.0 introduces a breaking change to the project data protocol. Use local Runtime 0.2.0-preview.1; do not replace just the npm package or just the image. Existing 0.3.0 projects can keep using their original image. Create a new project, migrate the source, then validate it; do not delete the old project or its data.

| 0.3.0 | 0.4.0 |
| --- | --- |
| `serveHuashengGui` / `HuashengGui` | `serveFlowProject` / `FlowProjectProvider` |
| `getMTProject` | `getSnapshot(): Promise<ProjectSnapshot \| null>` |
| `notifyMTProjectUpdated` | `notifyFlowProjectUpdated` |
| GUI edits | Implement `onProjectRename({ name })`; `PROJECT_METHODS` alone determines which other methods exist |

A snapshot returns `{ revision, timeline, presentation? }`, where timeline is an MTProject. Do not return an MTProject directly from getSnapshot. The project data process and the model tool process start separately; they share state through project files, not memory.

1. Generate a new project with `hs flow init` in the new CLI. Keep its `.mcp.json` and Runtime pin.
2. Move your application data I/O and finished-video conversion into the new project. Use `serveFlowProject` for the provider. Read the current files from the project directory on every request. Report corrupt files as errors; never overwrite them with an empty document.
3. Call `notifyFlowProjectUpdated()` after a model tool writes data; after the model writes files directly, call the platform tool `notify_flow_project_updated`. The platform rereads automatically after a successful edit handler. You need neither a custom snapshot publication tool nor a Stop hook.
4. Derive `presentation.chapter.chapters` and `presentation.scripts.cues` from the same application data. Times are in seconds: omit zero and the end of the video from chapters; sort cues by start time and do not overlap them.
5. Project rename is currently the only edit method. Do not declare node editing features that are not implemented.
6. On a copy of the project data, verify creation, reopening, model file writes, GUI rename, preview after an update, and packaging before releasing a new Flow version. Plugin authors are responsible for data format migration; the CLI does not automatically rewrite old application files.

See the [plugin specification](PLUGIN-SPEC.en.md) for the complete fields and conventions. The interfaces in this package’s `dist/index.d.ts` and `dist/mt-project.d.ts` are authoritative. Earlier drafts requiring a separately published snapshot file, a Stop hook or an npm Runtime do not apply to this version.
