---
name: videos
description: Make, edit, follow, export or post a Huasheng video, using the standard editor or a published Flow (做视频、找工作流、改分镜、导出、投稿). Use flows instead for developing the reusable workflow itself.
---

First establish whether this is a standard video or one made with a published Flow. Read `hs docs videos/standard` or `hs docs videos/with-a-flow` for the matching procedure (MCP: [standard](hs://docs/en/videos/standard), [with a Flow](hs://docs/en/videos/with-a-flow); replace `en` with `zh` for Chinese). Use `hs_help` for the installed command's flags and risk entry. Sign in via `hs_login` on `NO_CREDENTIAL`.

- For an existing video, start with its state. Otherwise create once, keep the returned cloud pid and pass it explicitly thereafter. Never start over after a timeout, queued message or later failure. Resume an interrupted `make` using its returned pid. Do not confuse a Flow ID or local dev session ID with a cloud pid.
- Choosing a Flow: inspect the author's description and let the user choose among suitable candidates; never invent an ID. Explain that production consumes credits but cannot be quoted in advance. Use Flow chat, not standard plan or clip tools. Wait until a question is answerable; for a custom card read its chat history. Distinguish queued input from steering the running reply. Background tasks can outlive the reply.
- On either path, wait again after a wait timeout. Answer a batch in one call only if the user's brief covers every decision; otherwise present all questions and options and stop. On standard videos show the storyboard and estimate before approval. Retry only when the state recommends it, once, explaining the daily slot cost.
- For edits, read before changing an item. Use labelled candidates to assess relevance, sharpness, watermarks, captions and reuse; pick by UUID, not a shifting index, or let the user choose in a card. Follow deferred edits by their task ID. Reread after card actions before describing the result.
- Use the reported risk entry and a request ID for writes. Quote when supported. Get agreement to the exact spend, submission or irreversible action before `hs_commit`; do not infer approval from a previous quote. Check state instead of resending an uncertain write. Follow service tasks by their task IDs and local MCP jobs via `hs_job` on the same connection.
- Stop at the requested outcome. Export only on request. Show a standard post preview before public submission; for Flow videos hand the upload page to the user rather than submitting. For manual editing or playback offer the workbench or timeline card if supported.

For materials, credits and posting details use `hs docs videos/materials`, `hs docs videos/credits` and `hs docs videos/export-and-publish`. Surface an `update` notice in the next reply and offer the independent upgrade skill.
