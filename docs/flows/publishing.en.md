# Publishing

[Flow guide](../flows.en.md)　·　[简体中文](publishing.md)

Before submitting, [inspect the package and write the detail page](https://github.com/huasheng-labs/huasheng-flows/blob/main/docs/guides/publishing.en.md). `hs flow pack` only checks and packs the Flow. The review and publication process described here was introduced in hs 0.7.6. Check `hs version` and read `hs docs read flows/publishing` for your installed version.

> **Just checking progress?** Use `hs flow show <flow-id>` to check the status or `hs flow publish --resume` in the original directory to follow the previous submission. Publishing or editing again may replace a version still under review.

## The steps of one publication

1. `hs flow publish` packs, uploads and submits the version for review.
2. **Machine review** checks the package structure, manifest, sandbox size and dependencies. It usually finishes in seconds, and a failure says why.
3. **Human review.** Once machine review passes, Huasheng checks that the Flow belongs in the Flow library. **You can already make videos with the version at this point**; nobody else can.
4. **Pending publish.** A version that passes human review waits for you to make it public; published with `--auto-release`, it goes public as soon as it passes.
5. **Public.** `hs flow release <flow-id>` makes a passed version the public one, and everyone on the website can use it.

| What you publish | After human review passes | Who can use it |
|---|---|---|
| Without `--auto-release` (the default) | Pending publish | You alone. Make a video with it and see how it does |
| With `--auto-release` | Public straight away | Everyone on the website |

For the first test, leave automatic publication off. Check the review status and [try your own version](#test-a-video-with-your-own-flow) before you [make it public](#making-it-public-taking-it-down-publishing-again).

## First publication

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Publish a new version of the Flow in [project path],
without making it public automatically.
Run hs docs read flows/publishing first.
Stop this project's hs flow dev sessions,
then publish with hs flow publish;
the first publication needs
--cover [cover image] --name [name] --summary [summary].
Do not add --auto-release.
Tell me the flow_id, version_code and stage afterwards;
if it is reviewing, follow it later with hs flow publish --resume.
```

**Do it yourself**: stop dev sessions, then publish from the Flow directory. `publish` packs again and sends `DESCRIPTION.md` as the Flow's detail page. The first publication needs `--cover` (an image file or URL), `--name` and `--summary`:

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "A one-minute narrated explainer from your script"
```

Going public for everyone as soon as review passes needs your explicit approval.

**Delegate to AI**:

```text
I approve making this publication public to everyone
as soon as it passes review:
publish the Flow in [project path]
with hs flow publish and --auto-release.
Tell me the flow_id, version_code and stage afterwards.
```

**Do it yourself**:

```bash
hs flow publish --cover ./cover.png --name "Science in a minute" --summary "One-minute explainer" --auto-release
```

To you a Flow has two versions only: the **public version** (the one everyone uses; none until the Flow is first made public) and the **new version** (the newest one you submitted while it is newer than the public version; at most one). Publishing returns the Flow ID (`flow_id`), the version number (`version_code`) and the new version's review stage (`stage`), the same states the website shows:

| `stage` | Shown on the website and in `hs flow ls --mine` | What it means |
|---|---|---|
| `reviewing` | Checking | Machine review is checking the package; `stale: true` means it is slower than usual and you can publish again |
| `in_review` | In review | Machine review passed and Huasheng is reviewing it; you can already create projects with it |
| `approved` | Pending publish | Passed review; only you can use it until `hs flow release <flow-id>` |
| `public` | Live | The public version; anyone can create projects with it |

Older versions only appear in the version history, and you cannot act on them: `history` is History (passed earlier, not the public version now), `rejected` is Rejected and `superseded` is Superseded. Contact Huasheng to go back to an older version.

If `publish` fails during review, check `review_source` and any available `review_reason` in the error.

| Error code | Who decided | What to do |
|---|---|---|
| `FLOW_REVIEW_REJECTED` | Machine review | Fix the package as the reason says and publish again |
| `FLOW_REVIEW_DECLINED` | Human review | Read the reason, change the Flow and publish again |
| `FLOW_REVIEW_REVOKED` | An administrator revoked the approval | Read the reason, change the Flow and publish again |
| `FLOW_REVIEW_FAILED` | Huasheng's review service failed, not your package | Publish again |

You can publish again while the new version is not public yet (Checking, In review or Pending publish): the version you publish replaces it, the replaced one is not reviewed any further and can no longer be made public, and `superseded_version` in the result names it.

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Check how far my Flow [Flow ID] has got:
follow the review with hs flow publish --resume
in the project directory,
or check with hs flow show [Flow ID] and hs flow ls --mine.
Tell me the version_code and stage,
and if it did not pass report
review_source and review_reason if available.
Do not publish again.
```

**Do it yourself**: if it returns `reviewing`, run `hs flow publish --resume` later to follow the review. It does not pack, upload or submit a new version. Check the current state with `hs flow show <flow-id>` or `hs flow ls --mine`: for your own Flow, `show` always shows the newest version's state and the reason it did not pass, also while an older version is public.

## Test a video with your own Flow

Once machine review passes (In review or Pending publish), you can test your new version. **Making a test video spends credits.** Check your balance with `hs account` before proceeding.

**Delegate to AI**: send this to a coding assistant connected to hs:

```text
Test a video with the new version of my Flow [Flow ID]:
use hs make --flow [Flow ID] --new-version with this script:
[test script], exported to ./test.mp4.
I approve the credits this test spends.
When the Flow asks a question,
give it to me as it is and let me answer.
Tell me the file path, project ID and actual cost afterwards.
Do not make the Flow public.
```

**Do it yourself**: while the Flow has no public version yet, `hs make --flow <flow-id>` creates the project with the new version:

```bash
hs make --flow 123 --script "Three facts about the West Lake" --out ./test.mp4
```

Once the Flow has a public version, `hs make --flow <flow-id>` uses it by default, the same one everyone else gets. To test the new version, add `--new-version` (only the author and Huasheng's internal reviewers can; it fails with `FLOW_VERSION_NOT_USABLE` while the new version is still checking, was rejected, or there is none):

```bash
hs make --flow 123 --new-version --script "Three facts about the West Lake" --out ./test.mp4
```

`hs project create --flow <flow-id> --new-version` works the same way.

## Making it public, taking it down, publishing again

**Delegate to AI**: when the test is good and you decide to go public, send this to the coding assistant:

```text
I have tested it and approve making
the new version of Flow [Flow ID] public to everyone.
Run hs flow release [Flow ID],
then tell me the version_code and stage.
```

**Do it yourself**:

- **Make it public**: `hs flow release <flow-id>` makes the new version the public one, live on the website immediately. There is no version to choose: only the new version can be made public, once it passed review (Pending publish); older versions cannot. While the new version is still checking, in review or rejected, or there is no new version, the command fails with `FLOW_NOTHING_TO_RELEASE`, says which, and changes nothing. Only the author can do it.
- **Taken down**: Huasheng does this. `hs flow show <flow-id>` and `hs flow ls --mine` then show `Taken down` with the reason; nobody else can see or use the Flow, and you cannot make any version public (`hs flow release <flow-id>` fails with `FLOW_TAKEN_DOWN`) until Huasheng restores it.
- **Publishing again**: publishing from the same directory adds a new version under the same Flow ID; the public version stays as it is until a new one is made public.

```bash
hs flow release 123
```

For the other commands (`hs flow edit <flow-id> --summary <text>`, `hs flow rm <flow-id>`), see the [command reference](../reference/cli.en.md#flows).
