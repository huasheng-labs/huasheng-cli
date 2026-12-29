# Run a separate browser

[简体中文](chrome-headless-shell.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe chrome-headless-shell`

Launch a headless browser for a one-off screenshot or rendered DOM.

## When to use it

Use for isolated browsing or a one-off page capture. Skip when relying on existing session page state.

- **Runs on** Sandbox
- **Director** Use the sandbox command `chrome-headless-shell`.
- **Check command** `chrome-headless-shell --version`
- **TypeScript SDK (Flow plugin code only)** `huasheng-flow-sdk/browser` · `launch`
- **Input** Local page URL, viewport and fresh output path. Check the installed version with --version.
- **Output** Screenshot file or DOM text. SDK launch creates a separate browser instance.
- **Cost** Each launch consumes sandbox memory and compute.

Set a timeout on the command and close any instance your SDK code launches.

## Examples

Capture a still with a timeout

```sh
timeout 20s chrome-headless-shell --window-size=1280,720 --screenshot="$PWD/title.png" "file://$PWD/cards/title/index.html"
```

Flow plugin code only · Read a local title and close the instance

```ts
import { launch } from 'huasheng-flow-sdk/browser'
import { pathToFileURL } from 'node:url'

export async function readTitle(file: string) {
  const browser = await launch()
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(file).href, { timeout: 20_000 })
    return await page.title()
  } finally {
    await browser.close()
  }
}
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-chrome-headless-shell/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-chrome-headless-shell
description: "Use for isolated browsing or a one-off page capture. Skip when relying on existing session page state."
---

Use the sandbox command `chrome-headless-shell`.
Check `capabilities describe chrome-headless-shell --lang en`. Without the catalog, check `command -v chrome-headless-shell` and `chrome-headless-shell --version`. If the entry or access is missing, explain and stop.
Confirm the page and output path, bound the run time and verify the output. Leave the shared browser running.
```
