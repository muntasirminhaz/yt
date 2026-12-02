# Release checklist: Commander for YouTube (written 2026-12-02)

State on 2026-12-02: no large build work is left. What remains is four owner decisions, a handful of small fixes, and the Apple account steps. Items marked "from 1 Dec" come from an earlier readiness review and were not rechecked today.

## A. Decisions (owner)

| # | Item | Why it matters | Document |
| --- | --- | --- | --- |
| A1 | Skip video ads and Hide promoted videos are on by default | YouTube sells ad-free viewing as Premium; this is the most likely reason for a rejection (guideline 5.2.2). Lower risk: ship both off by default and leave them in the Recommended preset | `.atlas/research/2026-12-02-app-store-page.md` section 9 |
| A2 | Background play is on by default on iPhone and iPad | Same Premium question as A1 | Same |
| A3 | Transcript file export and Privacy mode (needs the cookies permission) | Reviewers may ask about saving YouTube content and about the extra permission (from 1 Dec) | `.atlas/runbooks/review-notes.md` |
| A4 | Logo | Pending by owner decision. Not a blocker: the current icon is valid for submission | `.atlas/research/2026-12-02-logo-guide.md` |

## B. Fixes before submission (Claude can do these)

| # | Item | State | Document |
| --- | --- | --- | --- |
| B1 | Support web page says the ad features are "off by default" | Wrong since 2 Dec; fix after A1 is decided | `docs/` (GitHub Pages) |
| B2 | Privacy policy names SponsorBlock and Return YouTube Dislike as optional services | Not checked | `docs/` |
| B3 | Confirm in code that those two services receive only the video ID | Not checked; the review notes claim it | Store page doc, section 10 |
| B4 | Notes for App Review | Old runbook is stale; replace with the new draft once A1 to A3 and B3 are settled | `.atlas/runbooks/review-notes.md`; store page doc, section 10 |
| B5 | Old listing runbook against the new store page document | Reconcile so there is one source | `.atlas/runbooks/app-store-listing.md` |
| B6 | Every description bullet true on iPhone, iPad and Mac | Not checked | Store page doc, section 3 |
| B7 | Toolbar icon as PNG instead of SVG | Optional; works today | Logo guide, section 4 |
| B8 | "ai" live check fails (hides about 75% of AI search results, bar is 80%) | Open | `tests/live/run.mjs` |
| B9 | Release build tested on iPhone and Mac | Only Debug builds have been run | `.atlas/runbooks/build-run-debug.md` |
| B10 | iPad | Never tested; owner decided to ship without an iPad pass | `.atlas/runbooks/device-test-checklist.md` |

## C. Apple account steps (owner; needs the Apple ID)

| # | Step | Quick guide | Document |
| --- | --- | --- | --- |
| C1 | Apple Distribution certificate | Xcode > Settings > Accounts > team NRZ49VJVL5 > Manage Certificates > + > Apple Distribution. Only Apple Development certificates exist on this Mac today | `.claude/rules/swift.md` |
| C2 | App Store Connect record | appstoreconnect.apple.com > Apps > + > New App. Platforms iOS and macOS, name "Commander for YouTube", bundle ID `com.cyberm3.commander`, price Free | Store page doc, sections 1 and 7 |
| C3 | Listing text | Paste subtitle, promotional text, description, keywords, copyright | Store page doc, sections 2 and 3 |
| C4 | Category and age rating | Utilities, secondary Productivity; answer the age questions for 4+ | Store page doc, section 7 |
| C5 | Privacy | Privacy policy URL and Support URL (both pages are live, checked 2 Dec); privacy label "Data Not Collected" | Store page doc, section 8 |
| C6 | Screenshots | 6 iPhone (1206 x 2622), 5 iPad (2064 x 2752), 5 Mac (2880 x 1800). Needs your own or an openly licensed video in the player | Store page doc, section 4 |
| C7 | Archive and upload | After C1, Claude can build the Release archives; upload from Xcode Organizer or the command line | `.claude/skills/xcode-headless-build` |
| C8 | TestFlight check | Install the uploaded build on the iPhone and run the device checklist once | `.atlas/runbooks/device-test-checklist.md` |
| C9 | Submit for review | Paste the Notes for Review (B4); choose manual release | Store page doc, section 10 |

## Order

1. A1 to A3 (they change B1, B4 and the description).
2. B1 to B6, B9.
3. C1, C2 (can start now, in parallel).
4. C3 to C6, then C7 to C9.

## Already done

- Name, subtitle and price decided (2 Dec).
- Version 1.0, build 1 on all targets; privacy manifests in app and extension; encryption declaration set (from 1 Dec).
- Welcome screen, settings page and defaults reworked (2 Dec).
- Privacy and support pages are live.
