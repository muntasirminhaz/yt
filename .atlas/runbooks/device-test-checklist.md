# Device test checklist (v1, updated 2026-12-01, round 2)

Passed on iPhone: Open App prompts hidden, sponsor skip and marks, dislike counts, resume, toolbar buttons, toolbar hint lines, hide captions in previews, settings accordion and search, Use recommended, screenshot share, thumbnail save, PiP with the screen locked, search clear button, thumbnail switch and toolbar linked, per-channel intro and outro skip, AI words on search and Shorts, A–B loop with typedminecraft in any case is hidden |

## Mac: all checks passed 2026-12-01 (Remove started included). iPad: no device; relies on Mac and iPhone results.

## iPhone background play (2026-12-01)

Playback › Background play → Keep playing (default on iPhone and iPad): sound plays on through Home, app switcher and lock with the picture off; user pauses stay paused; returning has a 0.3–1.2 s gap while the picture comes back. Pause option pauses on leaving. Closing the tab or Safari stops playback. Data saver (144p while away) is Mac only: on iPhone a forced quality change stalled the sound in 3 of 6 tries and YouTube ignored a smaller player size.

Also passed on iPhone: Play with sound (first tap unmutes), Video facts panel with Playing at and the debug Quality log. Untested on iPhone: ad break marks, chapter maker. Untested on Mac since the rework: Background play picker (Keep playing, Picture off, Data saver, Pause).

## iPhone round, evening 2026-12-01 (passed)

Picture no longer goes black (toggle fault fixed); one tap gives sound after a reload; Audio mode shows the thumbnail and label; quality returns to automatic after Audio mode; background play with Keep playing.

## Mac: Background play, Audio mode, Video facts (passed 2026-12-01 by automation)

`node tests/live/background.mjs` through safaridriver, signed out, 9 of 9: toolbar without More; one Background play picker with four options; Keep playing; Picture off; Data saver (144p while hidden, 1080p back on return); Audio mode on (144p, thumbnail, label) and off (1080p back); Video facts Playing at and the debug-only Quality log.

Background play → Pause also passed by automation (Finder brought to the front, then Safari): 10 of 10.

`node tests/live/run.mjs` (updated for the toolbar without More), 18 of 18 on 2026-12-01: options, A–B loop, intro and outro skip, two toolbars, exact stats and velocity, video facts, comments beside the video, timestamp previews, thumbnail viewer, navigation, audio while away, AI hiding, thumbnail test card, channel Videos tab and tracker, live chat tidy and search. Signed out, so Watch Later, captions and ads stay manual.

Mac: nothing left to test by hand. iPad: no device.

## Test decision, 2026-12-01 (end of round)

- Mac: closed. The final code passed both live suites (10 of 10 and 18 of 18) after the last change, so earlier hand results are not repeated.
- iPhone: closed for everything on by default. Background play, Audio mode, the picture fix and one-tap sound were recorded on the final build.
- Not rechecked on iPhone, by decision: Pause, Show the toolbar off, Play with sound off, loop Apply. Each is the same code that passed on the Mac and does not touch the iPhone page layout.
- Mark ad breaks passed on iPhone 2026-12-01 (owner check). One iPhone check left, off by default: Chapter maker (toolbar Chapters, mark three moments, Copy).
- Carried as unverified, off by default: Intro ends here button, Hide Playables on iPhone, everything on iPad.

## Round after the toolbar and layout change (2026-12-01, iPhone, owner)

Existing installs keep a stored toolbar: use Settings › Reset (or tick the buttons by hand) to see the new default.

1. Toolbar under the video shows text chips on one line: `−  1×  +  Audio  Loop  Sleep`; it scrolls sideways when more buttons are ticked.
2. `+` raises the speed and the middle chip shows it; tapping the middle chip returns to normal speed.
3. Audio and Loop chips turn blue while on.
4. Appearance › Video list layout › Compact list: search results and the list under the video show the picture on the left, title on the right.
5. Same setting › Grid: two videos side by side; Shorts shelves and playlists keep full width.
6. Background play and Audio mode still work as in the earlier rounds (one leave-and-return each).

Owner results 2026-12-02 (iPhone): speed chips pass, Background play pass. Failed and changed: Compact list sat against the left edge on the watch page (padding moved to the card); Loop a section panel opened behind the list (the chip row scrolls inside the bar now, the panel is outside it); Audio mode kept buffering until Safari was closed (picture is now switched off only after 144p is playing, with a six second hand-back). All three need a retest on the phone.

Owner results 2026-12-02 (iPhone, later builds): Audio mode passed on three videos; Loop a section panel passed; Compact list and Grid passed on Home after rules for the Home card type; Appearance hide switches, Hide comments, Hide player overlays and Hide Share/Clip passed. Changed and awaiting a look: Hide voice search on the mobile site, Mix card alignment, narrower three-dot button, previews off by default, Hide Community posts on mobile. Untested on iPhone: Hide AI features.

Owner results 2026-12-02 (iPhone, final toolbar and layout round): passed: Hide voice search, previews off, Hide Community posts, narrower three-dot button, toolbar gap, straight edge under the player. Hide AI features passed. Still failing: Mix card sits inset from the other cards in Compact list and Grid (two guessed fixes did not match; needs the card's markup from the phone). iPad untested (no device).

Owner results 2026-12-02 (iPhone, Shorts): Stop Shorts from repeating passed; Hide the sound button on Shorts passed; Mix card margin fix installed, not yet confirmed. Open: Sort comments by newest on iPhone (needs the comments panel markup from the phone); Keep original titles on iPhone (needs a video with a translated title to observe). The phone currently runs a build with the temporary Copy page info button.

## Round after the settings page restructure (2026-12-02, iPhone, owner)

1. Settings: no footer; header shows the name, two short lines and two watch-time pills; groups run Toolbar, Playback, Watch page, Autoplay, Clean up ... Advanced.
2. Clean up holds the old Appearance switches under four subheadings; Captions holds Captions on, language and styling.
3. Advanced: Presets (Recommended, Focus, Data saver, Plain YouTube), each showing "Changes N settings. Tap again" before it applies; Backup; Reset; Support and Troubleshooting mode.
4. Plain YouTube removes the toolbar and every change; Recommended brings them back.
5. Toolbar under the video: `−  1×  +` as text, Audio, Loop and Sleep as round icons; Toolbar › Show names on the buttons switches to words.
6. Troubleshooting mode on: a blue Copy page info button appears on YouTube pages and says Copied when tapped.
7. Playables are hidden by default.
