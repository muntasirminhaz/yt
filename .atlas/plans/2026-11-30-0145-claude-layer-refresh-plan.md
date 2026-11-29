# Claude layer refresh (docs drift since the foundation commit)

Date: 2026-11-30. Docs only; no code, manifest or project-file change.

| # | Task | Done when |
|---|---|---|
| 1 | Signing state: team set in project, Apple Development identity present, `SIGN=auto`, `scripts/run-ios-device.sh` | CLAUDE.md, `rules/swift.md`, `xcode-headless-build` (SKILL, signing, troubleshooting) agree with `scripts/build.sh` |
| 2 | Popup removed: toolbar button opens `options.html` | No doc describes a shipped popup; `rg popup .claude CLAUDE.md` shows only platform facts |
| 3 | Layer 6 `youtube-page-model`: drop, point at `rules/extension.md` and `.atlas/knowledge/safari-youtube-limits.md` | OVERVIEW and `safari-web-extension` no longer promise it |
| 4 | File map and manifest "current state" in `safari-web-extension` | Matches `extension/manifest.json` |
| 5 | Live tests (`tests/live/`, safaridriver) documented | CLAUDE.md, build skill, debugging skill, runbook mention them |
| 6 | Runbook `build-run-debug.md`: current expectations, device run, live tests | Template-era expectations marked as history |
| 7 | Stale pointers: survey source path, foundation summary open items, VENDORED clone note | Paths resolve |
| 8 | Scratch: remove stray files in `.atlas/tmp/`; keep the build cache and vendor clones | Only README, .gitkeep, build/, vendor-clones/ remain |

Risk: bulk word swaps in skills; verify with a final grep.
