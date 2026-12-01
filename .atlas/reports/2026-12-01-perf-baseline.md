# Scan cost on real YouTube (Mac Safari automation, 2026-12-01)

Script: `node tests/live/perf.mjs` (reads the debug-only counters in `html[data-ytx-stats]`). Automation window, signed out, Mac hardware; the mobile rows are `m.youtube.com` loaded on the Mac.

| Scenario | Before | After card stamping |
| --- | --- | --- |
| Watch page playing 30 s, default settings | 0 scans | 0 scans |
| Watch page playing 30 s, feed filters on | 2 scans, 5 ms | 1–2 scans, 3–5 ms |
| Mobile watch page playing 30 s, filters on | 0 scans | 0 scans |
| Search results, 12 screens scrolled (about 105 cards), filters on | 4 scans, 24 ms, longest 12 ms | 4 scans, 10 ms, longest 3 ms |
| Mobile search results, 12 screens (about 115 cards) | 10 scans, 75 ms, longest 15 ms | 9 scans, 22 ms, longest 4 ms |
| One settings pass over all features | about 1.5 ms | same |

## Decisions

- Kept: feed scan skips cards already handled (stamp = settings version + card link); scans wait while the tab is hidden.
- Dropped as unmeasurable: per-frame script gating, a shared `timeupdate` dispatcher, replacing the Shorts, ad skip and facts timers, rewriting `:has()` rules. The player does not trigger page scans while playing, so the always-on "Continue watching?" scan costs nothing in practice.
- Not measured: iPhone hardware. Expect the same shape at several times the Mac's milliseconds.
