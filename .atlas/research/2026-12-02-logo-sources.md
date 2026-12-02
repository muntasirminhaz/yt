# Logo research: Commander for YouTube

Researched 2026-12-02. Facts only. "Unverified" = not confirmed from a primary source in this session.

Source keys:

| Key | URL |
|---|---|
| HIG | https://developer.apple.com/design/human-interface-guidelines/app-icons (last changed 2026-10-28) |
| IC | https://developer.apple.com/documentation/Xcode/creating-your-app-icon-using-icon-composer |
| CFG | https://developer.apple.com/documentation/xcode/configuring-your-app-icon |
| SWE | https://developer.apple.com/documentation/safariservices/creating-a-safari-web-extension |
| LAP21 | https://lapcatsoftware.com/articles/2021-7-7.html |
| FORUM | https://developer.apple.com/forums/thread/685682 |
| YTB | https://developers.google.com/youtube/terms/branding-guidelines |

## 1. Apple app icon rules

| Topic | Rule | Source |
|---|---|---|
| Master size | 1024x1024 px square layout for iOS, iPadOS, macOS; system scales down to all smaller sizes | HIG |
| Shape / mask | Supply square, unmasked layers; system applies the rounded-rectangle mask. Pre-masked layers "negatively impact specular highlight effects and make edges look jagged" | HIG |
| Canvas mask | "Don't export the canvas mask because the system applies that automatically" | IC |
| Grid / safe area | No numeric safe area published; "keep primary content centered to avoid truncation"; use the grid in the Apple Design Resources production templates | HIG, https://developer.apple.com/design/resources/ |
| Number of shapes | "Minimal number of shapes"; simple solid or gradient background; no need to fill the canvas | HIG |
| Text | "Include text only when it's essential." A first-letter mnemonic is explicitly acceptable; avoid words like "Watch" or "Play" | HIG |
| Line weight | "Avoid extremely thin line weights and sharp corners"; prefer clearly defined (not feathered) edges; consider filled, overlapping shapes | HIG |
| Baked-in effects | No own specular highlights, drop shadows, bevels, blurs, glows; the system adds them dynamically | HIG |
| Background | Icon Composer supplies solid or gradient backgrounds; an imported background layer must be "full-bleed and opaque". Avoid a hole/concave shape in the background layer | HIG |
| Transparency | Foreground layers may vary opacity. iOS 18 asset-catalog route: dark variant has a transparent background, tinted variant is grayscale | HIG, CFG |
| App Store rejects alpha in a flat 1024 marketing PNG | Unverified in this session | - |
| UI / hardware | Do not replicate standard UI components, screenshots, or Apple hardware | HIG |
| Colour spaces | sRGB, Gray Gamma 2.2, Display P3 | HIG |
| Consistency | Same design across all platforms; same core features across all appearances | HIG |

Appearance variants (iOS, iPadOS, macOS):

| Variant | Status | Source |
|---|---|---|
| Default (light) | Required | HIG |
| Dark | Optional; system generates if absent | HIG |
| Clear light, clear dark | Optional; system generates if absent | HIG |
| Tinted light, tinted dark | Optional; system generates if absent | HIG |
| Icon Composer naming | Default, Dark, Mono; Mono drives both clear and tinted | IC |
| iOS 18 asset catalog naming | Any, Dark, Tinted (iOS and iPadOS only) | CFG |

Formats:

| Format | Behaviour | Source |
|---|---|---|
| Icon Composer file (`.icon`) | One layered file for iOS, iPadOS, macOS, watchOS and App Store; Apple's recommended route. Replaces the AppIcon asset catalog when added | HIG, IC |
| Layer inputs | SVG preferred, PNG for raster/mesh gradients; text converted to outlines; maximum four groups | IC |
| Older OS releases | Xcode generates "a similar-looking version" at build time for deployment targets without Liquid Glass; keep asset catalogs if the old icon must stay on old releases | IC |
| Flat bitmap (PNG) | Still accepted; system segments it into two layers and applies Liquid Glass only to "large, simple shapes", not to text or thin lines | HIG |
| Asset catalog | iOS can use a single 1024 px image; macOS needs an asset for each size | CFG |

macOS shape as of macOS 26 and later:

| Fact | Source |
|---|---|
| macOS icons are square with a system-applied rounded-rectangle mask, same as iOS; HIG has no separate macOS considerations | HIG |
| Icons without a compliant asset are shrunk and placed on a grey rounded rectangle; also shown that way in Safari's extension settings | https://lapcatsoftware.com/articles/2025/6/2.html , https://daringfireball.net/2025/08/macos_26_tahoes_dead_canary_utility_app_icons , https://developer.apple.com/forums/thread/797971 |
| No reversal found as of June 2026 | https://weblog.rogueamoeba.com/2026/06/26/free-the-icons/ |
| Behaviour on the current macOS 27 specifically | Unverified; HIG text dated 2026-10-28 still states system masking |

## 2. Safari extension icon needs

| Item | Fact | Source |
|---|---|---|
| Manifest `icons` | PNG at 48, 64, 96, 128, 256, 512 px | SWE |
| Toolbar `action.default_icon` | PNG at 16, 19, 32, 38 px | SWE |
| Sizes observed on Mac | Toolbar 19/38 (Big Sur and later), 16/32 (older); Extensions settings 48/96; Websites pane and extension pages 64 | LAP21 (2021) |
| Sizes observed on iOS | Developer reports using 19, 24, 38, 48, 57, 72 px for menu and iPad address bar at 1x/2x/3x; another reports 48 and 144 | FORUM, LAP21 (both iOS 15 era) |
| iOS Settings list | Uses the container app icon, not the extension icons | LAP21 |
| Template treatment | Black-on-transparent toolbar icons are treated as template images; only the alpha shape matters | LAP21, https://github.com/WordPress/browser-extension/issues/15 |
| Tint on Mac | Active extensions are tinted with the user's accent/highlight colour | LAP21, https://github.com/uBlockOrigin/uBOL-home/issues/402 |
| Tint on iOS | Blue when active; inactive tint follows light/dark correctly since the iOS 15 release | FORUM |
| Coloured toolbar icons | Non-black icons escape template detection and get no active highlight; sources conflict on whether colour is always preserved | LAP21, WordPress issue above |
| Icon states | Separate state images can collapse into one identical tinted silhouette | uBOL issue above |
| SVG in `default_icon` | Not documented by Apple. 2021 report: SVG made the app icon show instead. Sept 2026 report: Safari 27 dropped the whole extension from Settings with an SVG toolbar icon. Use PNG | FORUM, https://github.com/nullnet-app/contextmint-bridge/pull/28 (single report) |
| `theme_icons` | Ignored by Safari (2021 report) | FORUM; current status unverified |
| Sizing | Safari app extensions size from the bounding box of non-transparent pixels, so file padding is ignored | https://lapcatsoftware.com/articles/2024/11/2.html (app extensions; web extensions unverified) |
| App icon relation | "Your app icons should relate visually to your extension icon and toolbar icon" | SWE |
| Official Apple text on tinting | None found; all tint behaviour above is from developer reports |

## 3. YouTube brand limits

| Rule | Source |
|---|---|
| Never use "YouTube", "YT", "You-Tube" or any variant in the overall app name | YTB |
| Describing the app as "for YouTube" or "works with YouTube" is allowed | YTB |
| Never use YouTube branding images with the app's overall name or description | YTB |
| "Do not adopt marks, logos, slogans, or designs that are confusingly similar to the YouTube trademarks or that imitate YouTube's trade dress, including ... distinctive color combinations, typography, graphic designs, product icons, or imagery" | YTB |
| Do not incorporate YouTube trademarks into your own trademarks or logos | YTB |
| YouTube logos and icons may not be recoloured, altered, obscured or distorted | YTB |
| No use implying association or endorsement without written permission | YTB |
| Only the three provided logo types may be used, each linking back to YouTube content | YTB |
| Violation consequence: request to modify the app or stop using the logos | YTB |
| Official palette: red #FF0000, almost black #282828, white #FFFFFF | Third-party summaries only (https://colorfyi.com/brands/youtube/); brand.youtube text not retrievable, unverified |
| Scope caveat | YTB binds YouTube API clients; trademark law applies regardless. Whether a generic play triangle in a non-red mark counts as "confusingly similar" is a legal judgement, unverified |

Implication for the C-ring plus play triangle: a play triangle alone is not listed as a protected element; a white triangle inside a red rounded rectangle is the YouTube icon. Red, white and near-black together is the "distinctive color combination" to stay away from.

## 4. Legibility

| Finding | Evidence | Source |
|---|---|---|
| Details are "hard to discern at smaller sizes"; thin lines and sharp corners lose crispness | Apple guidance | HIG |
| Thin lines in a flat bitmap get no Liquid Glass treatment | Apple guidance | HIG |
| Use whole-pixel stroke widths at 16 px; 1.5 px blurs | Blog consensus | https://dev.to/editpot/your-16px-favicon-is-blurry-because-of-geometry-not-the-resampler-4j94 , https://madevisualstudio.com/favicon-design-checklist-for-multiple/ |
| Minimum stroke at 16 px: 2 px (some say 2 to 3 px) | Blogs, disagree with each other | https://reezo.ai/blog/how-to-make-a-favicon-that-looks-sharp-at-16x16 , https://www.webtoolkit.tech/guides/favicons-in-2026 |
| A 2-unit stroke on a 24 grid becomes 1.33 px at 16 px; solid shapes hold weight better than outlines | Blog | https://pikaicons.com/blog/icon-sizes |
| Keep gaps at 1 px or more at 16 px so shapes do not merge; drop inner detail; exaggerate the one identifying feature | Blog | dev.to link above |
| Draw the 16 px version as its own drawing; snap horizontal and vertical edges to a 1/16 grid (curves and diagonals gain nothing) | Blog | dev.to link above |
| One bold form at 16 px; single silhouette without inner counters | Blogs | reezo link above, https://favicon.live/how-to-create-a-favicon-from-a-logo |
| Contrast: 3:1 minimum for graphical objects | WCAG 2.2 SC 1.4.11; not fetched this session | https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| Avoid a black background; colour backgrounds give the most contrast in dark icons | Apple guidance | HIG |

Relevance to the C-ring plus triangle at 16 px: the ring stroke, the ring opening and the gap around the triangle each need at least 1 px, ideally 2 px for the stroke; that is three features competing inside 16 px (derived from the rows above, not a sourced claim).

Icon colour and App Store conversion (all weak evidence: vendor and agency blogs, no primary study retrieved):

| Claim | Source |
|---|---|
| Colour-scheme tests top out near 7.3% conversion gain, attributed to SplitMetrics; original study not found, unverified | https://appdrift.co/blog/app-icon-design-best-practices-2026 |
| Case study: green variant, 1.8% more conversion | same |
| Colour-only change ranges quoted: 5 to 15%, 10 to 20%, 15 to 30% | https://www.appalize.com/hi/blog/creative-optimization/ab-testing-your-app-store-creative-assets , https://unstar.app/blog/app-store-ab-testing-screenshots-descriptions , https://www.mobileappicongenerator.com/blog/app-icon-ab-testing-conversion-guide |
| Dissent: "Stop testing icon color swaps"; needs 2,000 to 5,000 page views per variant per day for 14 days to detect a 5% relative lift | https://www.strataigize.com/blog/app-store-conversion-rate-optimization |
| Product Page Optimization allows up to three alternates; alternate icons must ship in the binary | same search set; Apple doc not fetched, unverified |

## 5. Competitor icons

Sample: 16 YouTube-related Safari extension and player apps from the US App Store search API (itunes.apple.com/search), thumbnails inspected 2026-12-02. Not a full category census.

| App | Background | Mark | Red | Play triangle |
|---|---|---|---|---|
| SponsorBlock for Safari | White | Red shield, white play | Yes | Yes |
| yPlayer for YouTube | Red gradient | White play | Yes | Yes |
| Adblocker For YouTube Videos | White | Red octagon, red disc, white play | Yes | Yes |
| Improved Tube | White | Red disc, white play | Yes | Yes |
| Better Player for Youtube | Red | White screen outline, sparkles | Yes | No |
| Tube PiP | White | Red rounded rectangle, white bolt | Yes | No |
| ProTube: Video Browser | White | Red faceted triangle | Yes | Abstract |
| FocusTube for Safari | Orange | Black rounded rectangle, white play | No | Yes |
| Unwatched for YouTube | Near black | Cyan stacked cards, play | No | Yes |
| Vinegar - Tube Cleaner | Green | Spray bottle | No | No |
| UnTrap for YouTube | White | Two black slanted bars | No | No |
| PiPifier | Black | Grey PiP glyph | No | No |
| PiPY | Blue | White PiP glyph | No | No |
| YubePiP | Orange | PiP glyph, globe | No | No |
| FloatTube | Blue | Card with red pill | Accent | No |
| Sink It for YouTube | Orange burst | Anchor illustration | No | No |

| Pattern | Count |
|---|---|
| Red as the dominant colour | 7 of 16 |
| Play triangle present | 6 of 16, plus 1 abstract |
| Red plus white play together (closest to the YouTube icon) | 4 of 16 |
| Navy or gold | 0 of 16 |
| Letterform or monogram | 0 of 16 |

| Differentiator | Basis |
|---|---|
| Red plus play is the largest single cluster but under half of this sample, so "the norm" holds only loosely | Table above |
| The best-known paid entries (Vinegar, UnTrap) avoid both red and the play triangle and use an object or abstract mark | Table above |
| Navy and gold, and a letter mark, are unused in the sample | Table above |
| A play triangle is the most repeated shape after red; it signals video but does not differentiate | Table above |
