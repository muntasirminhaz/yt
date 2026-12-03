# Release checklist: Commander for YouTube (updated 2026-12-03)

State: code and documents are ready for a first submission. What remains is the owner's check of the Release build on the iPhone and the Apple account steps.

## A. Decisions

| # | Item | State | Document |
| --- | --- | --- | --- |
| A1 | Skip video ads and Hide promoted videos on by default | Decided: stay on. Disclosed in the review notes. Remains the likeliest review question | `.atlas/research/2026-12-02-app-store-page.md` section 9 |
| A2 | Background play on by default on iPhone and iPad | Decided: stays on. Disclosed in the review notes | Same |
| A3 | Transcript | Decided and done: only "Open the transcript" ships; Copy transcript removed. Privacy mode and the cookies permission no longer exist | `.atlas/runbooks/review-notes.md` |
| A4 | Logo | Done 2026-12-03: Dial B, navy and gold, on every target. Icon Composer document `Shared (App)/AppIcon.icon` built into both apps; competitor side-by-side passed; favicon live. Owner approved the look on iPhone and Mac | `.atlas/knowledge/brand/commander-logo/README.md` |
| A5 | iPad | Ships on the strength of the iPhone and Mac tests; no iPad pass. Welcome screen has its own iPad variant since 2026-12-03, unseen on a device | `.atlas/runbooks/device-test-checklist.md` |

## B. Fixes

| # | Item | State |
| --- | --- | --- |
| B1 | Support web page said the ad features were off by default | Fixed in `docs/support.md`; live after GitHub Pages rebuilds |
| B2 | Privacy policy names SponsorBlock and Return YouTube Dislike | Checked: already correct |
| B3 | What the two services receive | Checked in code: SponsorBlock gets a 4-character hash prefix of the video ID, Return YouTube Dislike gets the video ID |
| B4 | Notes for App Review | Rewritten for today's defaults and settings groups: `.atlas/runbooks/review-notes.md` |
| B5 | Old listing runbook | Deleted; the store page document is the single source |
| B6 | Description bullets true per device | Mini player bullet corrected to "Mac and iPad". Screenshot on iPhone not verified on the device |
| B7 | Release build | Rebuilt 2026-12-03 with the new icon for Mac and iPhone; installed on the iPhone. Owner check passed 2026-12-03 from screenshots: icon, Safari menu icon, settings page and welcome screen, light and dark, iPhone and Mac. The Mac live suite last ran against the 2026-12-02 build (18 of 18) |
| B8 | "ai" live check | Passed on this run (it depends on what YouTube's search returns); the check now lists the titles it leaves visible |
| B9 | Toolbar icon as PNG | Done 2026-12-03: PNG 16, 19, 32, 38, 48, 72 |
| B10 | Temporary features | Only one exists: Troubleshooting mode (Copy page info button and console logging). Off by default, behind a switch in Advanced. Owner decided 2026-12-04: it stays in 1.0 |

## C. Apple account steps (owner)

| # | Step | Quick guide | Document |
| --- | --- | --- | --- |
| C1 | Apple Distribution certificate (done 2026-12-03, with Mac Installer Distribution) | Xcode > Settings > Accounts > team NRZ49VJVL5 > Manage Certificates > + > Apple Distribution | `.claude/rules/swift.md` |
| C2 | App Store Connect record | appstoreconnect.apple.com > Apps > + > New App. iOS and macOS, name "Commander for YouTube", bundle ID `com.cyberm3.commander`, price Free | Store page doc, sections 1 and 7 |
| C3 | Listing text | Paste subtitle, promotional text, description, keywords, copyright | Store page doc, sections 2 and 3 |
| C4 | Category and age rating | Utilities, secondary Productivity; 4+ | Store page doc, section 7 |
| C5 | Privacy | Policy `https://cyberm3.com/commander-for-youtube/privacy/` and support `https://cyberm3.com/commander-for-youtube/support/` (live and checked 2026-12-04), contact `contact@cyberm3.com`; label "Data Not Collected" | Store page doc, section 8 |
| C6 | Screenshots (done 2026-12-03) | 16 final drafts built: 6 iPhone (1320 x 2868), 5 iPad (2064 x 2752), 5 Mac (2880 x 1800), in `.atlas/knowledge/store/screenshots/<device>/`; rebuilt by `python3 .atlas/runbooks/store-shots.py`. Blender's Big Buck Bunny (CC BY) in the player. Owner to approve, then upload | Store page doc, section 4 |
| C7 | Archive and upload | Archives rebuilt 2026-12-04 with the cyberm3.com links and address, version 1.0 (1), in Xcode Organizer; test export with distribution signing succeeded for both. Upload from Organizer once C2 exists | `.claude/skills/xcode-headless-build` |
| C8 | TestFlight check | Install the uploaded build and run the device checklist once | `.atlas/runbooks/device-test-checklist.md` |
| C9 | Submit for review | Paste the Notes for Review; choose manual release | `.atlas/runbooks/review-notes.md` |

## Order

1. Done: owner check of the Release build.
2. Done: C1. Open: C2.
3. Done: C6 screenshots built. Next: C2, then C3 to C5.
4. C7 to C9.
