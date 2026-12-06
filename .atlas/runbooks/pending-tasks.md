# Pending tasks: Commander for YouTube (2026-12-07)

State: the App Store Connect record exists (Apple ID 6843611090, SKU `commander-youtube-1`) with listing text, images, age rating and review notes entered for iOS and macOS on 2026-12-06. Builds are uploaded and checked through TestFlight. Both platforms were submitted on 2026-12-07 and are waiting for review. What remains is the release after approval.

## 1. App Store Connect (owner, in this order)

| # | Task | Details | Status |
| --- | --- | --- | --- |
| 1 | Create the app record | iOS and macOS, "Commander for YouTube", `com.cyberm3.commander`, Free, 174 countries (China mainland left out) | Done 2026-12-06 |
| 2 | Paste the listing text | Entered on the iOS and macOS version pages and App Information | Done 2026-12-06 (owner confirmed the macOS notes and name fix) |
| 3 | Category and age rating | Utilities, Productivity; 4+; content rights "Yes, has the rights" | Done 2026-12-06 |
| 4 | Privacy | Policy URL set, "Data Not Collected" answered and published | Done 2026-12-06 (owner confirmed) |
| 5 | Upload the store images | 6 iPhone from `screenshots/iphone-6.3/` (1206 x 2622, the medium-display slot), 5 iPad, 5 Mac | Done 2026-12-06; iPhone Duo slot left empty |
| 6 | Upload the builds | Both 2026-12-04 archives, version 1.0 (1), uploaded from Xcode Organizer | Done 2026-12-06 (iOS 22:05, macOS 22:32) |
| 7 | TestFlight check | Install the uploaded build on the iPhone and the Mac, run `.atlas/runbooks/device-test-checklist.md` once. Confirm the Support page shows `contact@cyberm3.com` and the privacy and support links open cyberm3.com | Done 2026-12-07: iPhone and Mac TestFlight copies work (owner confirmed) |
| 8 | Trader status (EU) | Declared "not a trader"; Digital Services Act compliance shows Active for 27 countries | Done 2026-12-06 |
| 8a | Submit for review | Select the build on both version pages, then Add for Review; notes and manual release are already set | Done 2026-12-07: iOS 01:50, macOS 01:51, both "Waiting for Review" |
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
| Mac test copy | TestFlight 1.0 (1) in `/Applications`; the local Release build was removed 2026-12-07 |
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
| China mainland | Left out of 1.0: YouTube is blocked there and Apple asks for extra filings | 2026-12-06 |
| Trader status | "Not a trader": free app, no purchases. Revisit before any paid app or if Cyber M3 is registered as a business | 2026-12-06 |
| Accessibility labels | Not declared for 1.0; no audit has been run | 2026-12-06 |
| Big Buck Bunny credit | Last line of the App Store description and on the website | 2026-12-04 |

## 5. After launch

| Item | Note |
| --- | --- |
| Sort comments by newest on iPhone | Not built |
| Background play in tabs already open | A change takes effect after the page is reloaded; apply it live or show a "reload to apply" hint |
| Privacy policy edits | The text lives in the cyberm3 site only; change the date with every edit |

Related: `.atlas/runbooks/release-checklist.md` holds the full release record.
