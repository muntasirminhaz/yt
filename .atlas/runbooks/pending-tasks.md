# Pending tasks: Commander for YouTube (2026-12-04)

State: the app, the listing text, the store images and the website pages are ready. What remains is App Store Connect, the release itself; the website checks are done. The Mac and iPhone test copies were rebuilt 2026-12-04 with the new address and links. The archives to upload are the two dated 2026-12-04; the old ones are deleted. GitHub Pages is off and the `docs/` folder is gone, so the privacy policy text lives only in the cyberm3 site.

## 1. App Store Connect (owner, in this order)

| # | Task | Details | Status |
| --- | --- | --- | --- |
| 1 | Create the app record | appstoreconnect.apple.com > Apps > + > New App. Platforms iOS and macOS, name "Commander for YouTube", bundle ID `com.cyberm3.commander`, price Free | Open, next |
| 2 | Paste the listing text | Subtitle, promotional text, description, keywords, copyright "2026 Cyber M3". Source: `.atlas/research/2026-12-02-app-store-page.md`, sections 2 and 3 | Open |
| 3 | Category and age rating | Utilities, secondary Productivity; 4+ | Open |
| 4 | Privacy | Policy `https://cyberm3.com/commander-for-youtube/privacy/`, support `https://cyberm3.com/commander-for-youtube/support/`, label "Data Not Collected" | Open, pages live |
| 5 | Upload the store images | 6 iPhone, 5 iPad, 5 Mac, in `.atlas/knowledge/store/screenshots/<device>/` | Open, images approved |
| 6 | Upload the builds | Xcode > Window > Organizer > the two archives dated 2026-12-04, version 1.0 (1) > Distribute App > App Store Connect | Open; upload never tested |
| 7 | TestFlight check | Install the uploaded build on the iPhone and the Mac, run `.atlas/runbooks/device-test-checklist.md` once. Confirm the privacy and support links open cyberm3.com | Open, needs 6 |
| 8 | Submit for review | Paste `.atlas/runbooks/review-notes.md` into Notes for Review; choose manual release | Open, needs 1 to 7 |
| 9 | Release | After approval: put the App Store link on cyberm3.com in place of "Coming soon", then release the app | Later |

## 2. Website (owner, in the cyberm3 project)

| # | Task | Details | Status |
| --- | --- | --- | --- |
| 10 | Remove the extra SPF record | Cloudflare DNS: delete the TXT record `v=spf1 -all`, keep the Cloudflare one. Two SPF records are invalid | Done 2026-12-04; one SPF record remains, checked |
| 11 | Test the mailbox | Send a message to `contact@cyberm3.com` from another account and confirm it arrives | Done 2026-12-04, reported by the owner |
| 12 | Turn off the bot-detection script | Cloudflare > Security > Bots: Bot Fight Mode and JavaScript Detections off. Removes the script Cloudflare adds to every page | Reported done by the owner; the script was still in the home page when checked 2026-12-04, so look again. Optional |
| 12a | Confirm the old GitHub address is gone | Open `https://muntasirminhaz.github.io/yt/privacy`; it should say "not found" | Done 2026-12-04; the address shows GitHub's 404 page |

## 3. Available on request (Claude)

| # | Task | When |
| --- | --- | --- |
| 13 | Walk through the New App form and each App Store Connect field | When task 1 starts |
| 14 | Re-run the export test on the 2026-12-04 archives | Before task 6, if wanted; the earlier archives passed |
| 15 | Build the iPhone Duo image set | Only if App Store Connect shows a Duo slot; raw captures are in `.atlas/knowledge/store/screenshots/duo/raw/` |
| 16 | Draft the reply if App Review asks a question or rejects | After task 8 |

## 4. Decided

| Item | Decision | Date |
| --- | --- | --- |
| Store images | Approved | 2026-12-03 |
| Maker name | "Cyber M3" on the pages and in the copyright line; the seller name on the listing stays the account holder's | 2026-12-03 |
| Privacy and support pages | Live on cyberm3.com; the `docs/` folder is removed and GitHub Pages is turned off. Checked 2026-12-04: `muntasirminhaz.github.io/yt/` returns "not found"; `/yt/privacy` was still served from GitHub's ten-minute cache at the time | 2026-12-04 |
| Support address | `contact@cyberm3.com` in the app, the pages and the review notes | 2026-12-04 |
| Troubleshooting mode | Stays in 1.0, off by default | 2026-12-04 |
| Big Buck Bunny credit | Last line of the App Store description and on the website | 2026-12-04 |
| Link to a third-party site, transcript download | Not in 1.0 | 2026-12-03 |

## 5. After launch

| Item | Note |
| --- | --- |
| Sort comments by newest on iPhone | Not built |
| Blog and tutorials on cyberm3.com | Avoid "ad blocker", "free Premium" and "download videos" wording |
| Privacy policy edits | The text lives in the cyberm3 site only; change the date with every edit |

Related: `.atlas/runbooks/release-checklist.md` holds the full release record.
