# Settings page restructure, defaults and presets (2026-12-02)

Status: agreed 2026-12-02 (mini player 320 x 180, iPhone icons with a text stepper, presets Focus and Data saver) and built. Checks: unit tests, lint, live suites run.mjs 18/18 and background.mjs 10/10 on the Mac; settings page looked at in Mac Safari. Not checked: iPhone look of the toolbar and settings page; the watch-time pills (the automation window has no watch history); Copy page info from a real click on the Mac.

## 1. Defaults

| Item | Now | Proposed |
| --- | --- | --- |
| Hover previews (Mac, iPad) and viewport previews (iPhone) | Off since 2026-12-02 | No change |
| One tab plays at a time | On | No change |
| Turn off YouTube autoplay | On | Stays on (owner: mixed-to-high defaults stay) |
| Hide Playables | Off | On, every device |
| Mini player on Mac | On, 480 x 270 | On, 400 x 225 |
| Mini player on iPad | Off | Off (system Picture in Picture covers it) |
| iPhone toolbar | Text chips: speed, Audio, Loop, Sleep | Speed stepper as text; Audio, Loop, Sleep as round icon buttons; "Show names" switch offered on iPhone, off |
| iPhone recommended toolbar | Adds A-B | Same as default (no A-B, no Screenshot) |
| iPad toolbar | Under the video, icon + name | No change: the middle ground between Mac and iPhone |
| Recommended preset | Defaults + hide Shorts, chips, notifications, end wall, More videos, sound button, Compact list on iPhone | Same; Playables moves into defaults |

## 2. Group order (most used first)

1. Toolbar
2. Playback
3. Watch page
4. Autoplay
5. Clean up (Appearance merged in)
6. Shorts
7. Feeds
8. Player
9. Captions (was Accessibility; takes the caption rows from Playback)
10. Volume
11. Theme
12. Quality
13. Shortcuts (not iPhone)
14. Ads and sponsors
15. Power tools
16. Creator tools
17. Advanced

## 3. Merge Appearance into Clean up

One group, "Clean up", with plain subheadings: Under the video, On the player, Top bar and sidebar, Lists and layout. Setting keys do not change, so stored settings and backups keep working.

## 4. Captions

Rename Accessibility to Captions; move "Captions on", caption language and "Hide captions in previews" into it. Search still finds "accessibility" through a keyword.

## 5. Advanced, in four sections

| Section | Contents |
| --- | --- |
| Presets | Recommended, Focus, Data saver, Plain YouTube; each needs a second tap to confirm and says how many settings it changes |
| Backup | Export, Copy settings, Import |
| Reset | Reset all (back to Commander's defaults), second tap to confirm |
| Help and troubleshooting | Support link, version, Troubleshooting mode (was Developer logging), which also shows the Copy page info button on YouTube pages |

- Plain YouTube: every switch off and the toolbar hidden, so YouTube behaves as if Commander were not installed; one tap on Recommended or Reset brings it back.
- Focus: hides Shorts, Home feed, related videos, comments, end screens, chips and notifications.
- Data saver: previews off, quality capped at 480p, Background play on Data saver (Mac) or Keep playing (iPhone, iPad), autoplay off.
- Not proposed: "Pro/Max" and "Creator" presets. Creator tools already have their own Recommended button, and a "max" preset would switch on features that contact other services.

## 6. Header and footer

- Footer removed (Support, Export settings, version move into Advanced).
- Header full width, two lines: name and "Controls for YouTube. Private: nothing leaves this device."
- Watch time as two pills: "Today 22m" and "This week 1h 11m".

## 7. Copy page info

Ships behind Troubleshooting mode. Copies page structure and the page address to the clipboard only; nothing is sent. The Support page tells people to paste it into their report.

## Order of work and checks

1. Defaults and toolbar (unit test per device; iPhone look by owner).
2. Group order, merge, Captions rename (settings test; live suite opens groups by id, so ids stay).
3. Advanced sections, presets, confirmation (unit tests for each preset).
4. Header and footer.
5. Copy page info behind Troubleshooting mode.
6. Live suites on the Mac; owner check on iPhone.
