# Let a user confirm a plan with a card

[简体中文](gui.md) · **English**

Use an MCP Apps card when the user needs to choose or change something in the conversation. A card is not a project snapshot: the card collects a decision; the [snapshot](snapshot.en.md) tells the editor what to preview and export. The default starter’s `src/storyboard-card.ts` has a working storyboard approval card. For a smaller example, see the [title card](reference/examples/title-card.ts).

## Connect the tool to the card

1. Register the card HTML as a `ui://` resource with MIME type `text/html;profile=mcp-app`. Set the tool’s `_meta.ui.resourceUri` to that same URI.
2. Return a short `content` message for the model and `structuredContent` with the plan ID and the data the card displays. Each invocation opens a new card, so an older card must not assume it represents the current plan.
3. For a button such as **Confirm**, register an action on the same server with `_meta.ui.visibility: ['app']`. On click, use `app.callServerTool` with the plan ID and decision. Validate the ID and reject a stale or already-decided plan before writing project data. Offer an equivalent model-facing action for users who reply in chat instead.

## Keep the decision after reload

Write the decision to the project, not an iframe variable or browser storage. Read it back on user interaction; do not query on every mount, since reopening a conversation can mount many historical cards. After saving an edit that changes the preview, notify the host as described in [Flow concepts](concepts.en.md).

A card’s tool call defaults to a 60-second client timeout. Set an explicit timeout and forward progress for longer actions; a card cannot extend the platform’s 10-minute ceiling. See [Platform rules](platform-rules.en.md) for the separate limits on GUI methods and tools provided by cards.

When adapting the starter card, ask the coding agent: “Use the existing storyboard card to add a **Request changes** decision. Show how the button and a chat reply reach the same saved plan. Neither path should approve that plan or start narration.” Try both paths with a draft: you should be able to revise it, and an old card must not overwrite the revision.

## Test it in the browser

In `hs flow dev`, confirm once, reload, then open an older card. The saved decision should survive reload, and clicking the old card must not apply it again. Repeat using a chat reply instead of clicking. Passing a type check or packaging the Flow does not test any of these interactions.
