# Device test checklist (v1, updated 2026-12-01, round 2)

Passed on iPhone: Open App prompts hidden, sponsor skip and marks, dislike counts, resume, toolbar buttons, toolbar hint lines, hide captions in previews, settings accordion and search, Use recommended, screenshot share, thumbnail save, PiP with the screen locked, search clear button, thumbnail switch and toolbar linked, per-channel intro and outro skip, AI words on search and Shorts, A–B loop with typedminecraft in any case is hidden |

## Mac: all checks passed 2026-12-01 (Remove started included). iPad: no device; relies on Mac and iPhone results.

## iPhone background play (2026-12-01)

Playback › Background play → Keep playing (default on iPhone and iPad): sound plays on through Home, app switcher and lock with the picture off; user pauses stay paused; returning has a 0.3–1.2 s gap while the picture comes back. Pause option pauses on leaving. Closing the tab or Safari stops playback. Data saver (144p while away) is Mac only: on iPhone a forced quality change stalled the sound in 3 of 6 tries and YouTube ignored a smaller player size.

Also passed on iPhone: Play with sound (first tap unmutes), Video facts panel with Playing at and the debug Quality log. Untested on iPhone: ad break marks, chapter maker. Untested on Mac since the rework: Background play picker (Keep playing, Picture off, Data saver, Pause).

## iPhone round, evening 2026-12-01 (passed)

Picture no longer goes black (toggle fault fixed); one tap gives sound after a reload; Audio mode shows the thumbnail and label; quality returns to automatic after Audio mode; background play with Keep playing.

## Mac: remaining checks

| # | Settings to change | How to test | Pass when |
|---|---|---|---|
| 1 | Playback › Background play → Keep playing (default) | Play, switch to another tab for 20 s | Keeps playing, picture intact on return |
| 2 | Background play → Picture off | Play, switch tab, come back | Sound continues; picture returns at once |
| 3 | Background play → Data saver | Developer logging on; play, switch tab for 15 s, come back | Log shows 144p · away then the old quality · back; "144p → …" message |
| 4 | Background play → Pause | Play, click another app, click back | Pauses on leaving, resumes on return |
| 5 | Toolbar › tick Audio mode | Turn it on, then off | Thumbnail with ♪ Audio mode; picture and normal quality return |
| 6 | Creator tools › Video facts panel → On | Expand the panel | Playing at shows the quality; Quality log only with Developer logging |
| 7 | Settings page | Open Playback and Quality | One Background play picker; no old pause, background or audio-away switches |
