# App Store page: what goes on it (2026-12-02)

Status: proposal for the owner to approve or edit. Facts were read from Apple and YouTube pages on 2026-12-02; raw notes with every source link are in `.atlas/research/2026-12-02-app-store-page-sources.md`. "Unverified" means no primary source was found.

## 1. Summary of recommendations

| Item | Recommendation |
| --- | --- |
| Name | Commander for YouTube (21 of 30 characters) |
| Subtitle | "Playback controls for Safari" (28 of 30); decided 2026-12-02 |
| Price | Free; decided 2026-12-02 |
| Category | Utilities, secondary Productivity |
| Age rating | 4+ |
| Privacy label | Data Not Collected (one open point, section 8) |
| Screenshots | 6 for iPhone, 5 for iPad, 5 for Mac, with a short headline on each |
| Video | None at launch (section 6) |
| Lead message | Controls and a calmer page. Ad skipping and background play are stated plainly in the description but are not the headline |

## 2. Text fields

| Field | Limit | Proposed text |
| --- | --- | --- |
| Name | 30 | Commander for YouTube |
| Subtitle | 30 | Playback controls for Safari |
| Subtitle, rejected alternative | 30 | Speed, background play, tidy. Dropped: background play is a paid YouTube Premium benefit, so it carries more review risk |
| Promotional text | 170 | Speed stepper, background listening, loop, sleep timer and a cleaner page for YouTube in Safari. No account, no tracking, nothing leaves your device. (149) |
| Keywords | 100 bytes | `speed,shorts,background,audio,sponsor,skip,ads,dislike,loop,pip,sleep,timer,captions,hide,extension` (99) |
| Copyright | 2026 Cyber M3 | Brand name chosen by the owner 2026-12-03; the seller name on the listing stays the account holder's |
| What's New | 4000 | Not shown for the first version |

Rules behind these choices:

- Words already in the name or subtitle are indexed, so "YouTube", "Safari", "playback" and "controls" are left out of the keywords.
- No competitor names and no "Premium" in any field: Apple lists trademark terms in keywords as a common rejection reason.
- Promotional text can be changed at any time without a new version; name, subtitle and description cannot.
- Only the first sentence of the description shows before "more".

## 3. Description (draft)

> Commander is a Safari extension that gives you proper controls for YouTube on iPhone, iPad and Mac.
>
> PLAYBACK
> • Speed stepper from 0.07× to 16×, with your own default
> • Keep listening when you switch tabs or leave Safari
> • Audio mode, loop, loop a section, sleep timer
> • Picture in Picture and screenshot; mini player on Mac and iPad
> • Pick the quality once and keep it
>
> A CALMER PAGE
> • Hide Shorts, Mixes, Playables, comments, related videos and end screens
> • Compact list or grid layout for feeds on iPhone
> • Fast-forwards through video ads and presses Skip as soon as it appears
> • Hides promoted videos and banners
>
> OPTIONAL EXTRAS
> • Skip sponsor segments using the SponsorBlock community database
> • Show dislike counts using the Return YouTube Dislike service
> Both are off until you switch them on.
>
> QUICK SETUP
> One tap applies Recommended, Focus or Data saver. Every switch can also be set on its own.
>
> PRIVATE
> No account. No tracking. No data collected. Settings stay on your device.
>
> GOOD TO KNOW
> • Works on youtube.com in Safari. It does not change the YouTube app.
> • After installing, turn Commander on in Safari's extension settings and allow it on youtube.com.
> • Commander is an independent product and is not affiliated with YouTube or Google.
>
> Screenshots show Big Buck Bunny © Blender Foundation, peach.blender.org, licensed under CC BY 3.0.

Before using it: every bullet must be true on all three devices. Lines that are Mac or iPad only (mini player, screenshot) need "on Mac and iPad" added or must move out.

## 4. Screenshots

Built 2026-12-03: the final images, per-device headlines and crops are in `.atlas/runbooks/store-shots.py` and `.atlas/knowledge/store/screenshots/`. The table below is the original iPhone plan.

Sizes to upload (smaller sizes are scaled by Apple):

| Device | Size, pixels | How many |
| --- | --- | --- |
| iPhone | 1320 x 2868 portrait (6.9-inch) | 6 |
| iPad 13" | 2064 x 2752 portrait, or 2752 x 2064 landscape | 5 |
| Mac | 2880 x 1800 | 5 |

PNG or JPEG, no transparency, 1 to 10 per device.

Order (the first three are what search results show):

| # | Headline on the image | What is shown |
| --- | --- | --- |
| 1 | Your controls, right under the video | Watch page with the Commander toolbar: speed stepper, Audio, Loop, Sleep |
| 2 | Keep listening | Audio mode on, speed at 1.5× |
| 3 | A calmer page | Home feed in Compact list with Shorts and Mixes gone |
| 4 | Any speed, light or dark | Watch page in dark at 1.5× (replaced the sponsor-segments shot 2026-12-03) |
| 5 | Set up in one tap | Settings page with Quick setup at the top |
| 6 | Private by design | Plain card: No account. No tracking. No data collected. |

Rules that shape them:

- More than half of each set must show the product in use. Five of six do.
- Headlines may sit on the image if they do not cover the feature being shown.
- Rights: we are responsible for everything visible. Use your own uploaded video, or an openly licensed one, in the player. Avoid feeds full of other creators' thumbnails where possible; shot 3 is the hard one and may need a signed-in account subscribed only to channels that agree, or blurred thumbnails.
- Do not place the YouTube logo next to our name in a headline. The logo inside the real page in the screenshot is part of the page.
- At least one dark-mode shot is suggested by Apple.
- Keep it suitable for a 4+ rating: no mature video titles in view.

## 5. Icon

Shipped 2026-12-03. The store icon is `.atlas/knowledge/brand/commander-logo/png/ios-1024.png`; reasoning in `.atlas/research/2026-12-02-logo-guide.md`.

## 6. Preview video

Recommendation: skip it at launch.

| Reason | Detail |
| --- | --- |
| Rule | Previews may use only screen captures "of the app itself". Whether Safari with our extension running counts is unverified |
| Rights | A recording of youtube.com shows YouTube's interface and someone's video; Apple asks that we hold rights to everything shown |
| Cost | A rejected preview blocks the whole submission |

If added later: 15 to 30 seconds, 886 x 1920 (iPhone), 1200 x 1600 (iPad), 1920 x 1080 (Mac), up to 3 per device, our own video in the player. Script: toolbar tap on speed (5 s), Audio mode and switching tab (7 s), feed before and after clean-up (8 s), Quick setup (5 s).

## 7. Category, age, price

| Item | Choice | Why |
| --- | --- | --- |
| Primary category | Utilities | Matches Apple's definition; 2 of 4 comparable extensions use it |
| Secondary | Productivity | 1 of 4 uses it; Photo & Video does not describe playback control |
| Safari Extensions category | Check in App Store Connect | Apple shows an Extensions section; whether we select it or Apple assigns it is unverified |
| Age rating | 4+ | The app itself has no browser, chat or ads; all four comparable extensions are 4+ |
| Price | Free (decided 2026-12-02) | No purchases anywhere; the extension itself may not contain purchases or marketing |

## 8. Privacy and required links

| Item | State |
| --- | --- |
| Privacy policy URL | Required. Must say what is collected (nothing), and name SponsorBlock and Return YouTube Dislike as services contacted only when switched on |
| Support URL | Required, with real contact details |
| Privacy label | "Data Not Collected". Open point: the two optional services receive a video ID when switched on. Apple's definition covers data we or partners whose code we embed keep; we embed no code from them, so the label should hold, but this is unverified |

## 9. Review risks and how the page handles them

| Risk | Handling |
| --- | --- |
| Extension not disclosed (guideline 4.4) | First sentence of the description says "Safari extension"; "Good to know" explains how to turn it on |
| Ad skipping and background play are YouTube Premium benefits (5.2.2) | Not in the name or subtitle; described as what the extension does on the web page, never as "free Premium" or "ad blocker". Three of four comparable listings state ad removal openly, so this is common but not guaranteed |
| Downloading (5.2.3) | We do not download or convert video, audio or transcripts. Screenshot saves a single frame; do not use the word "download" on the page |
| "YouTube" in the name (4.1c, 5.2.1) | "for YouTube" form only, as YouTube's own branding page allows; no logo in the icon |
| Unverifiable claims (2.3.7) | No "best", "fastest", "#1" |
| Site access (4.4.2) | Only youtube.com is requested; say so in the review notes |

## 10. Notes for App Review

The text to paste is kept in one place: `.atlas/runbooks/review-notes.md` (updated 2026-12-02).

## 11. After launch

| Tool | Use |
| --- | --- |
| Product page optimisation | Test up to 3 alternative screenshot sets or icons for up to 90 days |
| Custom product pages | Separate pages for iPhone and iPad with their own screenshots and keywords, for example one aimed at "hide Shorts" |
| Creative assets (iOS 27 and later) | Optional image or video for the search result and page header, submitted without a new version |
| Ratings prompt | At most 3 prompts a year; the average rating shows in search |

## 12. Decisions

| Item | State |
| --- | --- |
| Subtitle | Decided: "Playback controls for Safari" |
| Price | Decided: free |
| Logo | Decided and shipped 2026-12-03: Dial B, navy and gold. Kit: `.atlas/knowledge/brand/commander-logo/README.md` |
| Video shown in the screenshots | Open. This means the YouTube video visible in the player inside each still screenshot, not a screen recording. It must be the owner's own upload or an openly licensed video |
| What the two optional services receive | Checked in code 2026-12-02: SponsorBlock gets a 4-character hash prefix of the video ID, Return YouTube Dislike gets the video ID. The privacy policy and review notes say the same |
| Ad skip, Hide promoted videos and background play on by default | Decided 2026-12-02: they stay on. The review notes disclose them |
| Transcript | Decided 2026-12-02: only "Open the transcript" ships; copying and exporting transcripts were removed |
