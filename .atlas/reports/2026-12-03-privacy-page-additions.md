# Privacy page: what to add (2026-12-03)

Page checked: `docs/privacy.md`, live at https://muntasirminhaz.github.io/yt/privacy, last updated 5 November 2026.
Checked against: the extension code in `extension/` as built for version 1.0 (1).

## Verdict

The page is true in its main claim: nothing is sent to the developer, and the two optional services are described correctly. It is incomplete in six places, because the extension has gained features since November. None of the gaps changes the "Data Not Collected" label. Items 1 to 6 should be added before submission; items 7 to 10 are good practice.

## Add before submission

| # | Gap | What the code does | Where |
| --- | --- | --- | --- |
| 1 | Name and date | The page says "Commander"; the store name is "Commander for YouTube". The date is a month old | `docs/privacy.md` lines 3 and 5 |
| 2 | Local records other than settings | The page mentions only settings. The extension also keeps, on the device: resume positions for up to 300 videos (video ID, position, time saved), watch time per day for 30 days, chapter drafts, and channel snapshots (channel name, subscriber and video counts over time) | `content-playback.js`, `content-creator.js` |
| 3 | Reset and Export scope | Reset clears settings only; the records in item 2 stay until the app is deleted. Export holds settings only | `defaults.js` (`reset`), `ui.js` |
| 4 | Requests to YouTube on your behalf | Playlist actions send a request to youtube.com as the signed-in user. To authorise it the extension reads YouTube's own sign-in cookie in the page, uses it once, and sends it only to youtube.com. Saving a thumbnail fetches the image from YouTube's image server | `page.js:150-158`, `content-power.js:252` |
| 5 | Clipboard | The extension writes to the clipboard when you press a copy button (link, chapter list, screenshot, settings). It never reads the clipboard | several `content-*.js` files |
| 6 | Support and Troubleshooting mode | Email is the only way data reaches the developer, and only if you send it. "Copy page info" puts the page address, layout details and video details on the clipboard (up to 15,000 characters); nothing is sent unless you paste it into an email | `content-appearance.js:42-60`, `options.js` |

## Good practice

| # | Gap | Suggested content |
| --- | --- | --- |
| 7 | Who is responsible | Name the developer as shown on the App Store ("Rizvi Ahmed") in place of "an individual developer". Decision for the owner |
| 8 | Companion app | One line: the app only explains how to turn the extension on; it has no network access and stores nothing |
| 9 | Site access | One line: the extension runs on youtube.com only and asks Safari for no other site, except the two optional services |
| 10 | The website itself | The page is hosted on GitHub Pages; GitHub may log visitor IP addresses. The site sets no cookies and has no analytics. Rewrite this line if the page moves to cyberm3.com |

## Not needed

| Item | Reason |
| --- | --- |
| Cookie banner | The site sets no cookies |
| Tracking statement or App Tracking Transparency | Nothing is tracked |
| Data request form | No data is held; the contact address is enough |
| Separate policies for iPhone, iPad and Mac | One page covers all three |

## Proposed text

Replace the opening line:

> Commander for YouTube is a Safari extension that adds playback and interface controls to youtube.com, with a small companion app. It is made by [developer name].

Replace "What stays on your device" with:

> ## What stays on your device
>
> - Your settings.
> - Where you stopped in a video, for up to 300 recent videos, so playback can resume.
> - Your watch time per day for the last 30 days, shown on the settings page.
> - Chapter drafts and channel snapshots you create with the creator tools.
>
> All of this is stored by Safari in the extension's local storage on each device. None of it is sent anywhere. Export and Import move your settings as a file you control.
>
> The extension reads the YouTube page in Safari to apply your settings. That happens on the device only. It runs on youtube.com and on no other site.

Add after it:

> ## Actions on YouTube
>
> Some buttons act on YouTube for you, such as changing a playlist or saving a thumbnail. These requests go from Safari to YouTube only, using the YouTube sign-in already in your browser. The extension does not store your sign-in and does not send it anywhere else.
>
> ## Clipboard
>
> The extension puts something on the clipboard only when you press a copy button. It never reads the clipboard.
>
> ## Support
>
> If you email for help, your message and address are used only to answer you. Troubleshooting mode adds a "Copy page info" button that copies the page address and technical details of the page to the clipboard. Nothing is sent unless you paste it into an email yourself.
>
> ## The companion app
>
> The app explains how to turn the extension on. It has no network access and stores nothing.

Replace "Retention and deletion" with:

> ## Retention and deletion
>
> Deleting the app removes the extension and everything it stored. Reset in the extension's settings clears the settings; resume positions, watch time, chapter drafts and channel snapshots stay until the app is deleted.

Add before "Contact":

> ## This website
>
> This page is hosted on GitHub Pages, which may log visitor IP addresses. The site sets no cookies and has no analytics.

## After the edit

| Step | Detail |
| --- | --- |
| Date | Set "Last updated" to the day of the edit |
| Rebuild | None. The page is a website, so the app archives stay valid |
| App Store Connect | Privacy label stays "Data Not Collected" |
| Review notes | No change needed |
