# SDK 0.4 → 0.5: speech APIs

SDK 0.5.0 matches the current tool gateway contract. Review call sites rather than just updating the dependency. Its companion Runtime 0.2.0-preview.6 provides the new default template, `FLOW_USER_DIR` and `peanut.assets`.

| Capability | 0.4 | 0.5 |
| --- | --- | --- |
| Voice list | `type` / `keyword` / `category` / `limit` | Use `listVoices({ voice_type: 0 })` for public voices; pass `1` for your own cloned voices. Filter the returned list in your code |
| Voice versions | `engine`, `is_default`, preview URL | `engines[{voice_id, model_name?}]`; the first entry is recommended |
| Narration subtitles | Request `srt: true`; response is an object | Request `subtitle: true`; optional `srt` string in response |
| Narration duration | Read `meta_url` / `sep_url` | Optional `duration_ms`; call ASR for actual duration if absent |
| ASR parameters | `calibration` / `with_words` | `post_process` / `word_timestamps` |
| ASR result | `utterances`, `start_time` / `end_time`, `audio_duration_ms` | `sentences`, `start_ms` / `end_ms`, `duration_ms` |

`voice_id` remains a **number**, and `voice_type` remains a required `0 | 1`. ASR no longer returns `calibration.applied`. Do not infer that alignment succeeded: check coverage of the original script and validate sentence and word timings. All times are milliseconds; convert to seconds for the finished video timeline.

Plugins use the 0.5 ASR fields above. From 0.5.1, the SDK reads `tools/list` on the current connection, submits recognition once using the fields declared by the gateway, and normalizes sentence and word timings from older gateways to millisecond fields. If the gateway does not declare a requested parameter, the SDK fails before submission. Published Flows include their build-time SDK; rebuild and publish a new version after upgrading.

```ts
import { listVoices, tts, asr } from 'huasheng-flow-sdk'

const { voices } = await listVoices({ voice_type: 0 })
const voice = voices.find(v => v.engines.length > 0)
if (!voice) throw new Error('No voice available')
const audio = await tts({
  text: script,
  voice_id: voice.engines[0]!.voice_id,
  voice_type: voice.voice_type,
  subtitle: true,
})
const timing = await asr({
  audio_url: audio.audio_url,
  post_process: 'align',
  reference_text: script,
  word_timestamps: true,
})
const seconds = (audio.duration_ms ?? timing.duration_ms) / 1000
```

Audio URLs expire. Keep the complete URL including signature parameters; removing the signature does not extend its lifetime. For long-lived projects, store the media files rather than just temporary links.

After upgrading, update the project SDK and lockfile inside `hs flow shell <session>`. Run typecheck and application tests, verify project creation and editing on the web, and check pack. Do not overwrite container dependencies by installing another copy on the host. Official Flows use TypeScript/Bun; do not install Python/pip or additional interpreters.

## English

SDK 0.5 follows the current gateway contract. Update call sites together with the dependency and lockfile:

- `listVoices` requires `voice_type: 0 | 1`; filter results in your Flow. The first engine is recommended. Voice IDs remain numbers.
- TTS takes `subtitle: true`, returns optional SRT text and `duration_ms`, and no longer returns `meta_url` or `sep_url`. Use ASR when duration is absent.
- ASR takes `post_process` and `word_timestamps`; returns `sentences` with `start_ms` / `end_ms`, optional `words`, and `duration_ms`. There is no alignment-success flag: verify script coverage and timings yourself.
- The compatibility update discovers the connected gateway’s ASR arguments before submitting and maps legacy sentence and word timings to the 0.5 API. An unsupported option fails before submission. Rebuild and publish existing Flows to include the SDK update.
- Times are milliseconds; convert to seconds for the video timeline. Preserve signed media URLs; removing their signature does not extend their lifetime. Persist media files for long-lived projects.
- Runtime 0.2.0-preview.6 adds the updated starter, `FLOW_USER_DIR` and explicit `peanut.assets`. Update dependencies inside `hs flow shell`, then typecheck, test, verify the web editor and pack. Flow authoring uses TypeScript/Bun, without Python, pip or extra interpreters.
