# Pending tasks: Commander for YouTube (2026-12-04)

State: the app, the listing text, the store images and the website are ready. What remains is App Store Connect and the release.

## 1. App Store Connect (owner, in this order)

| # | Task | Details | Status |
| --- | --- | --- | --- |
| 1 | Create the app record | appstoreconnect.apple.com > Apps > + > New App. Platforms iOS and macOS, name "Commander for YouTube", bundle ID `com.cyberm3.commander`, price Free | Open, next |
| 2 | Paste the listing text | Subtitle, promotional text, description, keywords, copyright "2026 Cyber M3". Source: `.atlas/research/2026-12-02-app-store-page.md`, sections 2 and 3 | Open |
| 3 | Category and age rating | Utilities, secondary Productivity; 4+ | Open |
| 4 | Privacy | Policy `https://cyberm3.com/commander-for-youtube/privacy/`, support `https://cyberm3.com/commander-for-youtube/support/`, label "Data Not Collected" | Open, pages live |
| 5 | Upload the store images | 6 iPhone, 5 iPad, 5 Mac, in `.atlas/knowledge/store/screenshots/<device>/` | Open, images approved |
| 6 | Upload the builds | Xcode > Window > Organizer > the two archives dated 2026-12-04, version 1.0 (1) > Distribute App > App Store Connect | Open; upload never tested |
| 7 | TestFlight check | Install the uploaded build on the iPhone and the Mac, run `.atlas/runbooks/device-test-checklist.md` once. Confirm the Support page shows `contact@cyberm3.com` and the privacy and support links open cyberm3.com | Open, needs 6 |
| 8 | Submit for review | Paste `.atlas/runbooks/review-notes.md` into Notes for Review; choose manual release | Open, needs 1 to 7 |
| 9 | Release | After approval: put the App Store link on cyberm3.com in place of "Coming soon", then release the app | Later |

## 2. Available on request (Claude)

| # | Task | When |
| --- | --- | --- |
| 10 | Walk through the New App form and each App Store Connect field | When task 1 starts |
| 11 | Re-run the export test on the 2026-12-04 archives | Before task 6, if wanted; the earlier archives passed |
| 12 | Build the iPhone Duo image set | Only if App Store Connect shows a Duo slot; raw captures are in `.atlas/knowledge/store/screenshots/duo/raw/` |
| 13 | Draft the reply if App Review asks a question or rejects | After task 8 |

## 3. Current builds

| Copy | State |
| --- | --- |
| Archives in Xcode Organizer | Two, dated 2026-12-04, version 1.0 (1), team-signed; the only ones to upload |
| Mac test copy | Release build of 2026-12-04; Safari must be restarted to load it |
| iPhone test copy | Release build of 2026-12-04, installed on the device |

## 4. Decided

| Item | Decision | Date |
| --- | --- | --- |
| Store images | Approved | 2026-12-03 |
| Maker name | "Cyber M3" on the pages and in the copyright line; the seller name on the listing stays the account holder's | 2026-12-03 |
| Link to a third-party site, transcript download | Not in 1.0 | 2026-12-03 |
| Privacy and support pages | Live on cyberm3.com; the site is a separate project | 2026-12-04 |
| GitHub Pages | Turned off; the `docs/` folder is removed and the old addresses return "not found" | 2026-12-04 |
| Support address | `contact@cyberm3.com` in the app, the pages and the review notes | 2026-12-04 |
| Troubleshooting mode | Stays in 1.0, off by default | 2026-12-04 |
| Big Buck Bunny credit | Last line of the App Store description and on the website | 2026-12-04 |

## 5. After launch

| Item | Note |
| --- | --- |
| Sort comments by newest on iPhone | Not built |
| Privacy policy edits | The text lives in the cyberm3 site only; change the date with every edit |

Related: `.atlas/runbooks/release-checklist.md` holds the full release record.
