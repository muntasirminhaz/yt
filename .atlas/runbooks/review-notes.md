# Notes for Review (draft; placeholders filled 2026-11-30, re-read against the shipped settings before submission)

Paste into App Store Connect > App Review Information > Notes (4000 bytes max). Contact phone in international format.

```
Commander is a Safari web extension for youtube.com with a small companion app. No sign-in, no in-app purchase, no analytics. No video or audio is downloaded or converted; the screenshot control saves one still frame. Two settings, both on by default and each with its own switch under Settings > Ads, act on advertising: "Hide promoted videos and banners" hides sponsored items in feeds, and "Skip video ads" mutes and fast-forwards player ads and presses Skip when it appears.

Enable on iOS: open the app once, then Settings > Apps > Safari > Extensions > Commander > Allow Extension. In Safari load https://www.youtube.com/watch?v=aqz-KE-bpKQ, tap the page menu, choose Commander, allow access.
Enable on macOS: open the app once, then Safari > Settings > Extensions and tick Commander. Load https://www.youtube.com/watch?v=aqz-KE-bpKQ, click the Commander toolbar button, allow access to youtube.com.

Settings open from the toolbar button (macOS) or the extension's entry in Safari's page menu (iOS). The companion app explains how to enable the extension, links the privacy policy and support page, and on macOS opens Safari's extension settings.

Permissions:
- storage: the user's settings.
- cookies (youtube.com only): the optional "Privacy mode" setting, off by default, copies the user's youtube.com cookies into the extension's local storage and signs YouTube out so it behaves as for a first-time visitor; turning it off restores them. Nothing leaves the device.
- Optional host permissions, each requested only when the user turns the matching setting on: sponsor.ajay.app (SponsorBlock segment skipping and DeArrow titles; sends a 4-character hash prefix of the video ID) and returnyoutubedislikeapi.com (dislike counts; sends the video ID).

What to try on https://www.youtube.com/watch?v=aqz-KE-bpKQ: the toolbar under the player (speed, loop, screenshot, quality), the Settings page groups Playback, Player, Appearance, Feeds, Power and Creator. The Power and Creator groups are advanced controls and are off by default.

Privacy policy: https://muntasirminhaz.github.io/yt/privacy. Support: https://muntasirminhaz.github.io/yt/support.
```
