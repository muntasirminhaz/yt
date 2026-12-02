# Features built but not yet verified on YouTube in Safari

Internal tracking only; nothing in the shipped UI marks these. Delete a row once it is confirmed working on a device.

| Key | Status |
|---|---|
| `findPanels` | unverified |
| `chatFilter` | unverified |
| `exactStats` | unverified |
| `searchFade` | unverified |
| `timestampPreview` | unverified |
| `factsPanel` | unverified |
| `chapterMaker` | unverified |
| `channelTracker` | unverified |
| `thumbTest` | unverified |
| `setIntro` | unverified (typed skips pass; the button is untested) |
| `chapters` | unverified |
| open-preferences button (iOS container app) | added 2026-12-01, unverified |
| `whenAway` (Background play picker) | iPhone Keep playing passed 2026-12-01; Pause on iPhone, all four Mac options and iPad untested |
| `startUnmuted` | iPhone: first tap unmutes, passed 2026-12-01; iPad untested |
| `chapterMaker` on iPhone | untested; facts panel and ad break marks passed on iPhone 2026-12-01 |
| Hide Playables on iPhone (`hidePlayables`, mobile selector) | unverified; passed on Mac 2026-12-01 |
| Mac live suites | `tests/live/background.mjs` 10 of 10 and `tests/live/run.mjs` 18 of 18 on the final code, 2026-12-01 |

## Owner decision 2026-12-02: ship without an iPad pass

- No iPad is available. The owner accepts shipping v1 on the assumption that what passed on iPhone and Mac holds on iPad.
- What that assumption covers: iPad loads the desktop site, so page features follow the Mac results (automated suites), and system behaviour (Background play, Audio mode, Play with sound) follows the iPhone results.
- Not covered by either: the toolbar under the video with icons and names on a touch screen, and the narrow-window case where iPad may receive the mobile site while the settings still treat it as an iPad.
- 2026-12-03: the app welcome screen has an iPad variant (address bar drawn at the top, extensions button described as a puzzle piece). Written without a device; the exact look of that button on iPadOS 26 and later is unconfirmed.
- 2026-12-03: the app icon on iPad comes from the same `AppIcon.icon` document as the iPhone; never seen on an iPad.
