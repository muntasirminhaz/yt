# Dial B icon set (2026-12-03)

Chosen: Dial B (C ring, handle at upper tip, play triangle), navy `#1B3A63` and gold `#E9BE5E`, flat background. Concepts: `.atlas/research/2026-12-03-logo-concepts.html`.

| Step | Output |
| --- | --- |
| 1 | Rewrite `.atlas/runbooks/icon-render.swift`: Dial B mark, same output names and styles as before |
| 2 | App icon set: `ios-1024` (flat), `-dark` (gold on clear), `-tinted` (white on clear), `mac-*` (rounded inset, unchanged style) |
| 3 | Extension icons 48 to 512; `LargeIcon` 128/256/384; `Resources/Icon.png` 256 |
| 4 | Toolbar: SVG replaced by black-on-clear PNG 16, 19, 32, 38 drawn on a 16 grid; manifest `default_icon` becomes a size map |
| 5 | Contact sheet PNG in `.atlas/tmp/icons/` for review; build macOS to confirm |

Out of scope: Icon Composer `.icon` file, macOS 26 squircle compliance (noted in the logo guide).
