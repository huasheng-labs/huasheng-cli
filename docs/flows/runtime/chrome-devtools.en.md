# Preview and debug pages

[简体中文](chrome-devtools.md) · **English**

[All sandbox capabilities](../runtime.en.md) · `capabilities describe chrome-devtools`

Open pages, inspect console messages or take screenshots in the shared browser.

## When to use it

Use to preview a page, diagnose rendering or inspect the console. Skip for video recording.

- **Runs on** Sandbox
- **Director** Use the sandbox command `chrome-devtools`.
- **Check command** `chrome-devtools --help`
- **Input** A URL or absolute file URL. Reuse the returned page ID for later commands.
- **Output** Page information, console messages or a screenshot at the requested path.
- **Cost** The browser runs in this sandbox. Reuse the same page across operations.

Use absolute screenshot paths. Running stop closes the browser shared with other Flow steps.

## Examples

Open a local page and find its ID

```sh
chrome-devtools new_page "file://$PWD/cards/title/index.html"
chrome-devtools list_pages
```

Replace 2 with the actual page ID

```sh
chrome-devtools take_screenshot 2 --filePath "$PWD/title.png"
```

## Optional director instructions

If the director needs to decide, adapt this guide in `skills/use-chrome-devtools/SKILL.md`. Merge it into any existing instructions for the same task.

```md
---
name: use-chrome-devtools
description: "Use to preview a page, diagnose rendering or inspect the console. Skip for video recording."
---

Use the sandbox command `chrome-devtools`.
Check `capabilities describe chrome-devtools --lang en`. Without the catalog, check `command -v chrome-devtools` and `chrome-devtools --help`. If the entry or access is missing, explain and stop.
Check the page list and reuse the target page. Capture only what is needed and report issues using the console. Leave other pages open.
```
