# App Store: what keeps Commander listed (2026-12-08)

Version 1.0 went live on 2026-12-07 (iOS) and 2026-12-08 (macOS). Apple can remove an app that is left alone. These are the rules and the dates to act on.

## Rules

| Rule | What Apple does | Source |
| --- | --- | --- |
| No update for three years and very few downloads in a rolling 12 months | Sends a notice in App Store Connect; an update must be submitted within 90 days or the app is removed until one is approved | Read 2026-12-08: https://developer.apple.com/support/app-store-improvements/ |
| App crashes on launch | Removed immediately | Same page |
| Developer Program membership lapses | The app leaves the store until the membership is renewed | Unverified today; membership runs to 2027-11-24 |
| Minimum Xcode and SDK for new uploads rises about once a year, usually in April | Old builds stay listed, but an update cannot be uploaded until it is built with the required Xcode | Unverified today; check https://developer.apple.com/news/upcoming-requirements/ |
| A new iOS, macOS or Safari version breaks the extension | No removal by rule, but a broken app draws bad reviews and can be reported | Our own risk |

## Dates

| When | Action |
| --- | --- |
| Every June (Apple's developer conference) | Test Commander on the new iOS, macOS and Safari betas |
| Every September | Ship an update built with the new Xcode if anything changed |
| Every April | Read the upcoming-requirements page before the next upload |
| Before 2027-11-24 | Renew the Developer Program membership |
| At least once a year | Ship an update, even a small one; this keeps the three-year clock far away and shows the app is maintained |
| When YouTube changes its page | Fix and ship; this is the most likely reason for an update |

## For each update

| Step | Detail |
| --- | --- |
| Version | Higher than 1.0 (1): raise the version or the build number |
| Listing | "What's New" text is required from the second version on |
| Review | Each update goes through App Review again; keep `.atlas/runbooks/review-notes.md` current |
