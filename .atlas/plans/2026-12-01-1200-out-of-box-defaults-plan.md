# Out-of-box defaults, welcome removal (2026-12-01)

Goal: the extension works on install with no setup step.

| # | Change | Files |
|---|---|---|
| 1 | Defaults on: backgroundPlay (iPhone/iPad only), dismissContinue, stripTracking, resumePositions, hideMoreVideos, pauseOtherTabs. qualityAuto off. controls = speedDown, speedUp, speedReset, loop, pip, screenshot, settings | extension/defaults.js |
| 2 | Background play active on first page load on touch devices (no stored flag yet); next video not blocked by autoplayBlockBackground in a tab that was already playing | extension/page.js, content-autoplay.js |
| 3 | Remove welcome page, install tab, focused/fast/clean presets, link row type, strings, CSS. Keep `recommended` preset for the per-section button | options.js/html/css, ui.js, background.js, defaults.js, messages.json |
| 4 | "No tracking" line on options home and container app; step 3 mentions the gear button | options.js, messages.json, Shared (App)/Resources |
| 5 | Tests and lint | tests/settings.test.js |

Unverified: backgroundPlay stays in BETA until confirmed on a real iPhone/iPad.
