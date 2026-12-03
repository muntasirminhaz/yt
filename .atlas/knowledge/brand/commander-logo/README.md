# Commander logo kit

Chosen 2026-12-03: **Dial B**. A gold C with a drag handle at its upper tip, around a play triangle, on navy. Decision and rejected options: `.atlas/research/2026-12-02-logo-guide.md` and `.atlas/research/2026-12-03-logo-concepts.html`.

## Colours

| Role | Hex |
| --- | --- |
| Background | Navy `#1B3A63`, flat |
| Mark | Gold `#E9BE5E` |
| Toolbar | Black on transparent; Safari tints it |

Gold on navy contrast: 6.7 : 1.

## Geometry (100 x 100 canvas)

| Part | Value |
| --- | --- |
| Ring | Centre 50,50; radius 26; stroke 10, round caps; open from 320° to 40° (opening on the right) |
| Handle | Centre 69.92,33.29 (ring's upper tip); radius 7; clear gap of 3 around it (knock-out radius 10) |
| Triangle | 45,39 / 45,61 / 63,50; 4-unit round join |
| Toolbar (16 grid) | Ring radius 6, stroke 2; handle radius 2 at 12.6,4.14, no gap; triangle 6.5,5.5 / 6.5,10.5 / 10.5,8 |

## Files

| File | Use | Ships at |
| --- | --- | --- |
| `svg/app-icon.svg` | Master, navy square, unmasked | Source for any new size |
| `svg/mark.svg` | Gold mark on transparent | Web, docs, dark backgrounds |
| `svg/mark-mono.svg` | Black mark on transparent | Single-colour print, tinted contexts |
| `svg/toolbar.svg` | 16 px toolbar drawing | Source only; Safari gets PNGs |
| `svg/layer-ring.svg`, `svg/layer-play.svg` | Two layers of the Icon Composer document; plain paths, no masks | `Shared (App)/AppIcon.icon/Assets/` as `ring.svg`, `play.svg`; navy fill is in `icon.json` |
| `png/ios-1024.png` | iPhone and iPad icon, also the App Store icon | `Shared (App)/Assets.xcassets/AppIcon.appiconset/` |
| `png/ios-1024-dark.png`, `png/ios-1024-tinted.png` | iOS dark and tinted variants | Same |
| `png/mac-16` to `png/mac-1024` | macOS sizes, rounded square inset 10% | Same, as `mac-<pt>.png` and `mac-<pt>@2x.png` |
| `png/icon-48` to `png/icon-512` | Extension icons | `extension/images/` |
| `png/toolbar-16`, `-19`, `-32`, `-38`, `-48`, `-72` | Safari toolbar button; 16 and 19 use the simplified drawing, 32 and up the full mark in black | `extension/images/`, `manifest.json` `action.default_icon` |
| `png/large-128`, `-256`, `-384` | iOS launch screen | `LargeIcon.imageset/large.png`, `@2x`, `@3x` |
| `png/icon-256.png` | App welcome screen | `Shared (App)/Resources/Icon.png` |
| `png/favicon-64.png`, `png/apple-touch-icon-256.png` | Support site | Formerly `docs/assets/`; the site is now the separate cyberm3 project |

## Regenerate

PNGs come from `.atlas/runbooks/icon-render.swift`; never edit them by hand.

```sh
DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer swift .atlas/runbooks/icon-render.swift .atlas/knowledge/brand/commander-logo/png
```

Check the `.icon` document without Xcode: `ictool AppIcon.icon --export-image --output-file out.png --platform iOS --rendition Default --width 512 --height 512 --scale 1` (`ictool` is in `Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables`). Renditions: Default, Dark, TintedDark, ClearLight.

Then copy each file to the place in the table above. The welcome screen (`Shared (App)/Resources/Base.lproj/Main.html`) draws the toolbar glyph inline as SVG in three places; change it there too.
