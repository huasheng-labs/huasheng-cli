# Publishing

[简体中文](publishing.md) · **English**

How to check the package, write the detail page and manage versions before publishing is covered by the guide in the huasheng-flows repository:

<https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/publishing.en.md>

## The steps of one publication

1. `hs flow publish` packs, uploads and submits the version for review.
2. **Machine review** checks the package structure, manifest, sandbox size and dependencies. It finishes in minutes, and a failure says why.
3. **Human review.** A Flow that goes public to everyone passes this step: Huasheng operations confirm it belongs in the Flow library.
4. **Going public.** A version that passes lands one of two ways, depending on whether you asked for automatic release:

| What you publish | After review passes | Who can use it |
|---|---|---|
| Without `--auto-release` (the default) | Self-only | You alone. Make a video with it and see how it does |
| With `--auto-release` | Public straight away | Everyone on the website |

**Use the default self-only version for testing.** Once it passes, it is a real version of your Flow; other people just cannot see it. When you are happy with what it produces, make it public:

```bash
hs flow release 123
```

## First publication

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Publish the Flow in [project path] as a self-only version. Run hs docs read flows/publishing first. Stop this project's hs flow dev sessions, then publish with hs flow publish; the first publication needs --cover [cover image] --name [name] --summary [summary]. Do not add --auto-release. Tell me the flow_id, version_code and stage afterwards; if it is reviewing, follow it later with hs flow publish --resume.
```

**Do it yourself**: stop dev sessions, then publish from the Flow directory. `publish` packs again and sends `DESCRIPTION.md` as the Flow's detail page. The first publication needs `--cover` (an image file or URL), `--name` and `--summary`:

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

Going public for everyone as soon as review passes needs your explicit approval.

**Delegate to AI**:

```text
I approve making this publication public to everyone as soon as it passes review: publish the Flow in [project path] with hs flow publish and --auto-release. Tell me the flow_id, version_code and stage afterwards.
```

**Do it yourself**:

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "One-minute explainer" --auto-release
```

Publishing returns the Flow ID (`flow_id`), the version number (`version_code`) and the review stage (`stage`):

| `stage` | What it means |
|---|---|
| `reviewing` | Machine review is checking the package |
| `self-only` | Passed review; only you can use it until `hs flow release <flow-id>` |
| `staged` | Passed review; waiting for Huasheng to approve it for the website |
| `listed` | Live on the Huasheng website; anyone can create projects with it |
| `rejected` | Review rejected the version; `review_reason` says why |

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Check how far my Flow [Flow ID] has got: follow the review with hs flow publish --resume in the project directory, or check with hs flow show [Flow ID] and hs flow ls --mine. Tell me the version_code and stage, and if it was rejected give me the review_reason exactly. Do not publish again.
```

**Do it yourself**: if it returns `reviewing`, run `hs flow publish --resume` later to follow the review. It does not pack, upload or submit a new version. Check the current state with `hs flow show <flow-id>` or `hs flow ls --mine`.

## Test a video with your own Flow

A self-only version exists for you to test.

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Test a video with my self-only Flow [Flow ID]: use hs make --flow [Flow ID] with this script: [test script], exported to ./test.mp4. I approve the credits this test spends. When the Flow asks a question, give it to me as it is and let me answer. Tell me the file path, project ID and actual cost afterwards. Do not make the Flow public.
```

**Do it yourself**: while the Flow has no public version yet, `hs make --flow <flow-id>` creates the project with it:

```bash
hs make --flow 123 --script "Three facts about the West Lake" --out ./test.mp4
```

Make it public when the result is good; after that, `hs make --flow 123` uses the public version on the website.

If the Flow is already public and you are testing the next version, `hs make --flow <flow-id>` keeps using the public version, so nobody else's entry point changes to an unverified build. Test the new version with `hs flow dev` instead.

## Making it public, taking it down, publishing again

**Delegate to AI**: when the test is good and you decide to go public, send this to the coding assistant:

```text
I have tested the self-only version and approve making Flow [Flow ID] public to everyone. Run hs flow release [Flow ID], then tell me the version_code, stage and live_on_website.
```

**Do it yourself**:

- **Make it public**: `hs flow release <flow-id>` promotes the self-only version, live on the website immediately. Only the author can do it.
- **Taken down**: Huasheng operations do this. While a Flow is off the shelf, new versions still pass review but do not go public until operations put it back.
- **Publishing again**: publishing from the same directory adds a new version under the same Flow ID; the version that is live today stays live until the new one passes review and goes public.

For the other commands (`hs flow edit <flow-id> --summary <text>`, `hs flow rm <flow-id>`), see the [command reference](../reference/cli.en.md#flows).
