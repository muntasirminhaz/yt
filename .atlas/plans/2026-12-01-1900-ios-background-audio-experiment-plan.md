# iOS background audio experiment (2026-12-01)

- Theory: WebKit on iOS pauses media typed as video when Safari goes to the background; audio-only media may keep playing. YouTube also pauses itself on visibilitychange.
- Audio mode on iPhone and iPad: deselect the video track (`video.videoTracks[i].selected = false`) so the element plays as audio; reselect when Audio mode turns off.
- page.js on touch devices: while `html.ytx-audio` is set, report the page as visible, swallow visibilitychange, pagehide and blur, and retry play if a pause lands around backgrounding.
- Test: toolbar Audio mode on, play, go Home, lock, switch apps. Keep it if it plays reliably; otherwise revert both pieces.
