# Logo guide: Commander for YouTube (2026-12-02)

Status: shipped (owner, 2026-12-03), commits `a19b6bf` and later. Files, colours and geometry: `.atlas/knowledge/brand/commander-logo/README.md`. Sections 1 to 8 below are the original proposal, kept as the reasoning.

## Decision (2026-12-03)

| Item | Outcome |
| --- | --- |
| Mark | Dial B: gold C with a drag handle at its upper tip, play triangle inside. Section 2's C-ring, with the handle added so it reads as a control |
| Colour | Navy `#1B3A63` and gold `#E9BE5E`, flat; red-orange triangle, Safari blue and YouTube red were weighed and rejected |
| Why | Play triangle says video; handle says control; ring is the C; three shapes hold at 16 px and in greyscale; no sampled competitor uses navy, gold or a letter |
| Rejected | Mixer (read as audio), Remote (read as gaming), Dial A (two-tone ring fades in greyscale), Seek A and B (no C, generic player) |
| Concept sheet | `.atlas/research/2026-12-03-logo-concepts.html` |
| Seen on device | Mac: Dock, welcome screen, Safari Extensions settings (no grey squircle), toolbar. iPhone: installed 2026-12-03 |

## Open icon work

| Item | Status |
| --- | --- |
| Icon Composer `.icon` file | Done 2026-12-03: `Shared (App)/AppIcon.icon`, written by hand and checked with `ictool`; compiled into both apps. Owner to look at it on the iPhone and Mac |
| Toolbar icon | Done 2026-12-03: 32 px and up use the full mark with the gap around the handle; 48 and 72 added so the iPhone menu is not upscaled |
| iPad | Same asset files; not installed on a physical iPad |
| Support site favicon | Pushed 2026-12-03 |
| Acceptance check 3 (side by side with six competitors) | Passed 2026-12-03 against SponsorBlock, yPlayer, FocusTube, Unwatched, Vinegar and YubePiP, in colour and greyscale: the only navy, gold or letter mark; four of the six centre on a play triangle in a box or shield, ours is the only one inside a ring |
| Store screenshots (release checklist C6) | Not taken; will show the new icon |

Raw research with every source: `.atlas/research/2026-12-02-logo-sources.md`.

## 1. What is wrong with the current logo

| Problem | Detail |
| --- | --- |
| Says nothing about video | Three gold chevrons pointing up read as a military rank or "scroll to top" |
| Toolbar glyph misreads | Two up-chevrons look like a "collapse" control in Safari's toolbar |
| Good part worth keeping | Navy and gold: of 16 competitor icons sampled, 7 are red and none uses navy, gold or a letter |

## 2. The mark

A letter **C drawn as a thick open ring**, opening on the right, with a **solid play triangle** sitting in the opening and pointing right.

| Element | Rule |
| --- | --- |
| Meaning | C for Commander, triangle for video; the ring also reads as a control dial |
| Shapes | Two only: ring and triangle. No text, no third element |
| Ring stroke | About 14% of the icon width on the 1024 master; round ends |
| Triangle | Slightly rounded corners; optically centred (shift about 3% right of true centre) |
| Gap | Clear space between ring ends and triangle at least half the stroke width |
| Size on canvas | Mark fills about 60% of the canvas, centred; the system crops corners |

## 3. Colour

| Use | Colour |
| --- | --- |
| Background | Navy `#1B3A63` (current), flat or a very light top-to-bottom gradient |
| Mark | Gold `#E9BE5E` (current) |
| Dark variant | Same mark on near-black navy |
| Tinted and clear variants | Mark only, one grey level; the system colours it |
| Never | Red background with a white triangle, or a rounded red rectangle of any kind: that is YouTube's icon |

## 4. Sizes and files

| Asset | Spec | Source |
| --- | --- | --- |
| App icon master | 1024 x 1024, square, corners not rounded (the system masks it on iPhone, iPad and Mac) | Apple HIG, App icons |
| Recommended format | Icon Composer `.icon` file with the ring and triangle as SVG layers; the system then makes dark, tinted and clear versions | Apple, Icon Composer |
| No baked effects | No shadows, glows or highlights; the system adds its own | Apple HIG |
| Extension icons | PNG at 48, 64, 96, 128, 256, 512 | Apple, Creating a Safari web extension |
| Toolbar icon | Black on transparent, so Safari treats it as a template and tints it (accent colour on Mac, blue on iPhone when active) | Developer reports, not Apple text |
| Toolbar format | Ours is an SVG and works today. Apple documents PNG only (16, 19, 32, 38), and one September 2026 report says Safari 27 dropped an extension over an SVG toolbar icon. Switch to PNG with the new logo | Apple; single report |

## 5. Small-size version (toolbar, 16 px)

The full mark has three details in 16 px (stroke, opening, gap), which is too many. The toolbar gets its own drawing:

| Rule | Value |
| --- | --- |
| Stroke | 2 px, on whole pixels |
| Gaps | At least 1 px |
| Triangle | Solid, at least 5 px tall |
| Check | Must be recognisable in one colour at 16 px next to Safari's own toolbar icons |

## 6. Brand limits

| Rule | Source |
| --- | --- |
| No YouTube logo, no mark "confusingly similar", no imitation of its colour combination or product icons | YouTube API branding guidelines |
| A play triangle on its own is not listed as protected; a white triangle in a red rounded rectangle is | Same |
| App icon, extension icon and toolbar icon should clearly be the same design | Apple, Creating a Safari web extension |

## 7. Acceptance checks before it ships

1. Contact sheet at 16, 32, 64, 128 and 1024 px, light and dark background.
2. Toolbar glyph next to Safari's own icons, active and inactive.
3. Side by side with the six nearest competitors' icons: must not be mistaken for any.
4. Greyscale test: the mark still reads.

## 8. Weak evidence, not relied on

- Claims that icon colour lifts store conversion by 2 to 30% come from vendor blogs only.
- YouTube's exact red hex values could not be confirmed from its brand site.

