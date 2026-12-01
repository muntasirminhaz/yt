# Notes for Review (draft; rewritten 2026-12-01 against the v1 defaults)

Paste into App Store Connect > App Review Information > Notes (4000 bytes max). Contact phone in international format.

```
Commander is a Safari web extension for youtube.com with a small companion app. No sign-in, no in-app purchase, no analytics. No video or audio is downloaded or converted; the screenshot control saves one still frame. Two settings under Settings > Ads act on advertising; both are off by default and only the user can turn them on: "Hide promoted videos and banners" hides sponsored items in feeds, and "Skip video ads" mutes and fast-forwards player ads and presses Skip when it appears. "Background play" (on by default on iPhone and iPad) lets a video keep playing its sound when the user locks the screen or switches apps; the user can choose Pause instead. "Hide Open App prompts" (iPhone and iPad, on by default) hides the banner asking the user to install the YouTube app.

Enable on iOS: open the app once, then Settings > Apps > Safari > Extensions > Commander > Allow Extension. In Safari load https://www.youtube.com/watch?v=aqz-KE-bpKQ, tap the page menu, choose Commander, allow access.
Enable on macOS: open the app once, then Safari > Settings > Extensions and tick Commander. Load https://www.youtube.com/watch?v=aqz-KE-bpKQ, click the Commander toolbar button, allow access to youtube.com.

Settings open from the toolbar button (macOS) or the extension's entry in Safari's page menu (iOS). The companion app explains how to enable the extension in three steps, links the privacy policy and support page, and opens the extension's settings (Safari's settings on macOS, the Settings app on iOS).

Permissions:
- storage: the user's settings.
- Optional host permissions, each requested only when the user turns the matching setting on: sponsor.ajay.app (SponsorBlock segment skipping; sends a 4-character hash prefix of the video ID) and returnyoutubedislikeapi.com (dislike counts; sends the video ID).

What to try on https://www.youtube.com/watch?v=aqz-KE-bpKQ: the toolbar under the player (speed, loop, screenshot, quality), every section of the Settings page (Playback, Quality, Appearance, Shorts, Clean up, Feeds, Ads and sponsors, Player, Toolbar, Autoplay, Volume, Watch page, Theme, Power tools, Creator tools, Accessibility, Shortcuts, Advanced). Power tools and Creator tools are off by default. Copy and export buttons copy text to the clipboard or save the user's own settings or channel list; no video, audio or transcript is saved.

Privacy policy: https://muntasirminhaz.github.io/yt/privacy. Support: https://muntasirminhaz.github.io/yt/support.
```
