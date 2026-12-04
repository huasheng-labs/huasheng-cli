# Publishing

[简体中文](publishing.md) · **English**

Publishing makes a Flow available on Huasheng for others to use. This page describes the commands, review states, versioning and updates.

## Pack and check

Before publishing, stop dev sessions and pack:

```bash
hs flow pack
```

`pack` prints its checks and the package contents. Make sure no credentials, user data, project data or private footage is included. It also checks that `DESCRIPTION.md` exists and is not still the template.

Ask the coding agent for a release review, not a release: “Read the complete `hs flow pack --json` file list and findings. Match the MCP entrypoints to files in the archive. Flag private media, credentials or test project data by path, without printing their contents. Stop before publishing.” Review its list of suspect paths and warnings yourself. A clean package is not a listed Flow.

## Publish

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

The first publication needs `--cover` (an image file or URL), `--name` and `--summary`. `publish` packs again and does not take the pack ZIP as an argument. It sends `DESCRIPTION.md` as the Flow's detail page (description and usage sections).

Publishing returns a Flow ID and version information:

```json
{
  "flow_id": "12345",
  "version_id": "v1",
  "version_code": 1,
  "status": "reviewing",
  "stage": "reviewing"
}
```

## Review states

| `stage` | What it means |
|---|---|
| `reviewing` | Machine review is checking the package |
| `staged` | Passed review; waiting for an operator to list it on the website |
| `listed` | Live on the Huasheng website; users can create projects with it |
| `rejected` | Review rejected the version; `review_reason` says why |

If `publish` returns `reviewing`, run this later to check progress:

```bash
hs flow publish --resume
```

Check the result:

```bash
hs flow show <flow-id>
hs flow ls --mine
```

`ls --mine` shows your Flows with their current state: "In review", "Awaiting listing", "Live", etc.

## Using the published Flow

Until an operator lists it, nobody can create videos with it, including you. `hs make --flow <flow-id>` and `hs project create --flow <flow-id>` stop with `FLOW_NOT_LISTED`. Keep testing with `hs flow dev` until it is listed.

Once listed, users can find it with `hs flow ls` and make videos with:

```bash
hs make --flow <flow-id> --script @brief.txt --out ./video.mp4
```

## Versioning

Publishing again from the same directory adds a new version:

```bash
# Fix a bug, change business logic
hs flow publish
```

The Flow keeps its ID. The new version goes through review again. While it is reviewing, the previous live version stays live. Once the new version passes, it replaces the old one.

Each version has its own `version_code` (1, 2, 3...). Users' existing projects keep running the version they were created with; new projects get the latest live version.

## Edit display fields

Change the summary, name, cover or other display fields without changing code:

```bash
hs flow edit <flow-id> --summary "New summary text"
hs flow edit <flow-id> --cover ./new-cover.png
hs flow edit <flow-id> --description DESCRIPTION.md
```

Display changes are published as a content-only version that goes through review. The Flow keeps its current display until the change passes.

## Delete

```bash
hs flow rm <flow-id>
```

Deletes the Flow permanently. This cannot be undone. Users' existing projects keep working, but no new projects can be created. Do not use this to take a Flow down temporarily.

## Where to go next

| You want to | Read |
|---|---|
| Understand the project layout | [The project](project.en.md) |
| Show progress and the result | [Project snapshot](snapshot.en.md) |
| Add tools the agent can call | [Tools](tools.en.md) |
| Find out why something failed | [Debugging](debugging.en.md) |
