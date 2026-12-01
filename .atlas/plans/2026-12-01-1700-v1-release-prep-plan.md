# v1 release prep (approved 2026-12-01)

- Defaults off: `adSkip`, `hidePromoted`, `backgroundPlay`.
- Removed: Privacy mode (`guestMode`) and the `cookies` permission, DeArrow titles, transcript download (`transcriptSave`, `transcriptFormat`, `saveTranscript` action, `srt` helper).
- Settings page: one-page layout on every wide screen; Support page shows the background-play limit on iPhone and iPad.
- Container app page: small icon header, three step cards, no illustrations, shorter copy.
- Docs: Notes for Review, privacy, support, compliance skill, listing draft (`.atlas/runbooks/app-store-listing.md`), device checklist (`.atlas/runbooks/device-test-checklist.md`).
- Verify: lint, JS tests, Debug builds on iPhone and Mac, Release builds for iOS and macOS. Commit after the owner's device checks.
