# Notes for Review (updated 2026-12-02 against the v1 defaults)

Paste into App Store Connect > App Review Information > Notes (4000 bytes max). Contact phone in international format.

```
Commander is a Safari web extension for youtube.com with a small companion app. No sign-in, no in-app purchase, no analytics. No video, audio or transcript is downloaded, copied or converted; the screenshot control saves one still frame.

Settings that act on advertising or playback, all of which the user can turn off in Settings: "Hide promoted videos and banners" (on by default) hides sponsored items in feeds. "Skip video ads" (on by default) mutes and fast-forwards player ads and presses Skip when it appears. "Background play" (on by default on iPhone and iPad) lets a video keep playing its sound when the user switches tabs or leaves Safari; the user can choose Pause instead. "Hide Open App prompts" (iPhone and iPad, on by default) hides the banner asking the user to install the YouTube app.

Enable on iOS: open the app once, then Settings > Apps > Safari > Extensions > Commander > Allow Extension. In Safari load https://www.youtube.com/watch?v=aqz-KE-bpKQ, tap the button at the left of the address bar, choose Commander, then Always Allow.
Enable on macOS: open the app once, then Safari > Settings > Extensions and tick Commander. Load https://www.youtube.com/watch?v=aqz-KE-bpKQ, click the Commander toolbar button, allow access to youtube.com.

Settings open from the toolbar button (macOS) or the extension's entry in Safari's page menu (iOS). The companion app explains the steps with illustrations, links the privacy policy and support page, and opens the extension's settings (Safari's settings on macOS, the Settings app on iOS).

Permissions:
- storage: the user's settings.
- Host access: youtube.com only.
- Optional host permissions, each requested only when the user turns the matching setting on: sponsor.ajay.app (SponsorBlock segment skipping; sends a 4-character hash prefix of the video ID) and returnyoutubedislikeapi.com (dislike counts; sends the video ID).

What to try on https://www.youtube.com/watch?v=aqz-KE-bpKQ: the toolbar (under the player on iPhone and iPad, in the player on Mac) with speed and loop, and the Settings page: Quick setup, Toolbar, Playback, Ads and sponsors, Shorts, Clean up, Feeds, Watch page, Player, Captions, Theme, Shortcuts (Mac and iPad), Power tools, Creator tools, Advanced. Power tools and Creator tools are off by default. Copy and export buttons copy text to the clipboard or save the user's own settings or tracked-channel list.

Privacy policy: https://cyberm3.com/commander-for-youtube/privacy/. Support: https://cyberm3.com/commander-for-youtube/support/.
```
