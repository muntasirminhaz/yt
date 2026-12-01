# Performance, per-device defaults, toolbar and feed layout (2026-12-01)

Goal: less work per page on every device, a first-run setup that suits each device, a toolbar that reads at a glance, and feed layout choices. No behaviour the device rounds already passed may change.

## Findings from the code (not yet measured)

| # | Finding | Where | Cost |
| --- | --- | --- | --- |
| F1 | `dismissContinue` is on by default, so the whole-page mutation observer runs on every page for every user | `content.js:38`, `content-page.js:88` | A scan up to 3 times a second while a video plays, because the player itself changes the page constantly |
| F2 | Every scan re-reads every card on the page, including ones already handled | `content-feeds.js` `scan`, `content-power.js`, `content-creator.js` | Grows with scroll depth; worst on long home and search feeds |
| F3 | All 17 content scripts load in every YouTube frame (`all_frames: true`) | `manifest.json:61` | Full start-up cost repeated in chat, embed and sign-in frames |
| F4 | Six separate `timeupdate` listeners per video, attached even when the feature is off | playback, quality, autoplay, player, sponsors, power | 4 calls a second each, most return at once |
| F5 | Fixed timers: Shorts 250 ms, ad skip 500 ms, facts 2 s | `content-shorts.js:69`, `content-ads.js:54`, `content-creator.js:71` | Wake the processor while nothing changes |
| F6 | Scans and timers keep running while the tab is hidden | scanner, timers | Battery in background tabs |
| F7 | `page.js` needs Safari 18 (`world: "MAIN"`); on Safari 17 quality, background play, sound and Watch Later tools silently do nothing | `.claude/rules/extension.md` | iOS 17 users get a half-working product |
| F8 | Toolbar is rebuilt from 31 icon definitions and two panels on each mount; on phone it shows icons only, no labels | `content-ui.js` | Small; mostly a clarity problem |

## Phase 0: measure first (Safari automation)

- New `tests/live/perf.mjs`: home feed scrolled 10 screens, search page, watch page playing 30 s, Shorts.
- Records per page: scans run, total scan time, longest single scan, timer wake-ups, script start-up time per frame, number of frames the scripts loaded in.
- Run before any change and after each phase; numbers go in `.atlas/reports/`.
- A change that does not move a number is dropped.

## Phase 1: less work (no visible change)

| Step | Change | Fixes |
| --- | --- | --- |
| 1.1 | Scanner ignores mutations inside the player and inside Commander's own elements; runs in idle time (`requestIdleCallback`, timeout fallback); stops while the tab is hidden and runs once on return | F1, F6 |
| 1.2 | Scans handle only new or changed cards: each handled card is stamped with a settings version; a settings change bumps the version | F2 |
| 1.3 | `dismissContinue` no longer uses the page scanner: it reacts to the pause that the "Continue watching?" dialog causes, then looks for the dialog once | F1 |
| 1.4 | Frames: a tiny first script decides per frame. Top page gets everything; live chat frame gets chat tidy only; embeds get the player features; all other frames get nothing | F3 |
| 1.5 | One shared `timeupdate` dispatcher in `content.js`; features subscribe only while switched on | F4 |
| 1.6 | Timers replaced by events: Shorts uses `ended`/`timeupdate`; ad skip relies on its class observer and keeps a timer only while an ad is showing; facts row updates on the `ytx:quality` event | F5 |
| 1.7 | Passive listeners where missing; cinema and mini player scroll work moved to `IntersectionObserver` | F5 |
| 1.8 | CSS: check the 15 `:has()` hide rules with the Phase 0 numbers; rewrite only those that show up in style recalculation time | measured only |

Not planned: splitting or lazy-loading the script files. The whole extension is 216 KB of plain text and parses in a few milliseconds; the cost is in what runs afterwards, not in loading.

## Phase 2: minimum OS

| Option | iPhone / iPad | Mac | Effect |
| --- | --- | --- | --- |
| A (recommended) | iOS and iPadOS 18.0 | macOS 14 with Safari 18 (`strict_min_version` 18.0) | Every installed copy has the full feature set (F7). No iPhone is lost: iOS 18 runs on the same iPhones as iOS 17. Three older iPads are lost |
| B | iOS 26 | macOS 15 | Allows newer CSS and APIs without guards, but drops iPhone XS and XR for no measured gain |
| C | Keep 17.0 | Keep | Keeps a group of users for whom half the product does not work |

- With A: change `IPHONEOS_DEPLOYMENT_TARGET`, `strict_min_version`, `tests/manifest.test.js`, the API floor table in the skill, and the listing notes together.
- Speed on old devices comes from Phase 1, not from the OS floor. The floor is about correctness.

## Phase 3: defaults per device

| Setting | iPhone | iPad | Mac | Reason |
| --- | --- | --- | --- | --- |
| Toolbar position | below player | below player | in player | Touch targets; nothing covers the picture |
| Toolbar buttons | Speed, Audio mode, Loop, Sleep timer | Speed, Audio mode, Loop, Picture in Picture, Screenshot | Speed, Loop, Picture in Picture, Screenshot, Settings | Phone: listening and repeat; Mac: capture and settings |
| Background play | Keep playing | Keep playing | Keep playing | Unchanged |
| Play with sound | on | on | not offered | Unchanged |
| Mini player on scroll | not offered | off | on | iPad has system Picture in Picture |
| Dismiss "Continue watching?" | on | on | on | Stays on; made cheap by 1.3 |
| Feed layout (Phase 5) | Standard | Standard | Standard | New layouts are opt-in; nobody's page changes on update |
| Hide Shorts, ad skip, quality | off | off | off | Opinionated; stay in "Use recommended" |

- "Use recommended" preset also becomes per device (phone: compact list feed, hide Shorts, sleep timer; Mac: toolbar in both places as today).
- Existing users keep their stored choices; only untouched settings follow the new defaults.

## Phase 4: toolbar and icons

| Item | Change |
| --- | --- |
| Speed | The three gauge icons become one stepper: `−` `1.25×` `+`. The middle shows the current speed and a tap resets it to normal. Works for every screen size and removes the confusing icons |
| Phone and narrow windows | Text chips instead of icons: `− 1× +`, `Audio`, `Loop`, `Sleep`. Short labels come from new `as_<id>` strings (full names stay for the settings list and VoiceOver) |
| Wide screens | Icons stay in the player; the bar below the player keeps icon + label as today |
| Icon review | Redraw the ones that read poorly at 22 px: Loop a section, Stop vs Loop, Mini player vs Picture in Picture (near identical today), Fill and crop, Set intro. Each is checked side by side on a contact sheet before it ships |
| Overflow | Phone bar scrolls sideways on one line instead of wrapping to a second row |
| Build cost | Glyphs are created only for the buttons actually shown (F8) |

## Phase 5: feed layout options

New row `feedLayout` in Appearance, CSS only, one class on `<html>`.

| Value | iPhone | iPad / Mac |
| --- | --- | --- |
| Standard | YouTube's own | YouTube's own |
| Compact list | Thumbnail left (about 42% width), title, channel and views on the right; about 3 times as many videos per screen | Same, as a single column |
| Grid | 2 columns, title limited to 2 lines, avatar hidden | Choose 3 to 6 per row |

- Applies to Home, Subscriptions, search results and the list under the player on phone.
- Shorts shelves, posts and ads keep full width or follow the existing hide switches.
- Extra beyond the request: "Videos per row" on iPad and Mac, since YouTube forces 3 large cards on wide screens.
- The mobile markup is read live through Safari automation on `m.youtube.com` before any selector is written.

## Order, checks and risk

| Order | Phase | Check | Risk |
| --- | --- | --- | --- |
| 1 | 0 measure | Baseline report | none |
| 2 | 1 less work | `scripts/test.sh js`, `scripts/lint.sh`, live suites `run.mjs` 18/18 and `background.mjs` 10/10, perf numbers down | Medium: 1.4 and 1.5 touch every feature; done one step at a time with the suites after each |
| 3 | 2 OS floor | Manifest test, both builds | Low |
| 4 | 4 toolbar | Live suite toolbar checks; iPhone look by the owner | Low |
| 5 | 3 defaults | Unit test per device for `DEFAULTS` | Low |
| 6 | 5 layouts | Mac automation at phone width; iPhone look by the owner | Medium: YouTube markup changes; fails soft to Standard |

iPhone retest needed at the end: Background play, Audio mode, toolbar, feed layouts (about 10 minutes). Nothing else from the earlier rounds is touched in a way that needs a second pass, provided the live suites stay green.

## Decisions needed

1. OS floor: A, B or C.
2. Speed stepper replaces the three speed buttons: yes or keep icons.
3. New feed layouts opt-in (recommended) or on by default on phone.

## Outcome (2026-12-01)

| Phase | Result |
| --- | --- |
| 0 Measure | Done: `tests/live/perf.mjs`, report `.atlas/reports/2026-12-01-perf-baseline.md`. The extension ran 0 page scans in 30 s of playback; findings F1, F3, F4, F5 did not show up in the numbers |
| 1 Less work | Kept 1.2 (card stamping: feed scroll scan time down 60–70%) and the hidden-tab part of 1.1. Dropped 1.3–1.8 as unmeasurable |
| 2 Minimum OS | iOS 18.0, `strict_min_version` 18.0, macOS deployment target stays 14.0 |
| 3 Defaults | Toolbar per device (`TOOLBAR` in `defaults.js`); below the player on iPad; mini player on by default on Mac only; "Use recommended" on iPhone adds Compact list and Loop a section |
| 4 Toolbar | Speed stepper `− 1× +` everywhere; text chips on one scrolling line on the mobile site; redrawn Loop a section, Fill the frame, Mini player, Picture in Picture; frame-step icons were pointing the wrong way and are fixed |
| 5 Layouts | `feedLayout` on iPhone (Standard, Compact list, Grid), CSS only. iPad and Mac already had "Videos per row" (`gridColumns`); a desktop compact list was not added |

Checks: JS tests and lint pass; live suites `run.mjs` 18/18 and `background.mjs` 10/10 on the Mac; toolbar and both layouts rendered on `m.youtube.com` at phone width in Mac Safari. Not checked: the same on a real iPhone, and anything on iPad.
