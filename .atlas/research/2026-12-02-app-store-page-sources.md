# App Store product page research (read 2026-12-02)

Source keys:

| Key | URL |
|---|---|
| ARG | https://developer.apple.com/app-store/review/guidelines/ (page states "Last Updated: October 16, 2026") |
| INFO | https://developer.apple.com/help/app-store-connect/reference/app-information |
| VER | https://developer.apple.com/help/app-store-connect/reference/platform-version-information |
| SHOT | https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications |
| PREV | https://developer.apple.com/help/app-store-connect/reference/app-preview-specifications |
| PREVM | https://developer.apple.com/app-store/app-previews/ |
| PP | https://developer.apple.com/app-store/product-page/ |
| SEARCH | https://developer.apple.com/app-store/search/ |
| ASSET | https://developer.apple.com/app-store/asset-best-practices/ |
| UPLOAD | https://developer.apple.com/help/app-store-connect/manage-app-information/upload-app-previews-and-screenshots |
| 233 | https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots |
| CPP | https://developer.apple.com/app-store/custom-product-pages/ |
| PPO | https://developer.apple.com/app-store/product-page-optimization/ |
| CAT | https://developer.apple.com/app-store/categories/ |
| AGE | https://developer.apple.com/help/app-store-connect/reference/age-ratings-values-and-definitions |
| PRIV | https://developer.apple.com/app-store/app-privacy-details/ |
| SAF | https://developer.apple.com/safari/extensions/ |
| YTB | https://developers.google.com/youtube/terms/branding-guidelines |
| YTP | https://support.google.com/youtube/answer/6308116 |

## 1. Character limits

| Field | Limit | Notes | Source |
|---|---|---|---|
| App name | 2 to 30 characters | Editable until submitted; afterwards only with a new version | INFO, ARG 2.3.7 |
| Subtitle | 30 characters | "appears below your app's name throughout the App Store"; changes need a new version | INFO, PP |
| Promotional text | 170 characters | Editable any time without a new submission; "doesn't affect your app's search ranking" | VER, PP |
| Description | 4000 characters | Plain text, no HTML; first sentence is what shows before "more"; editable only with a new version | VER, PP |
| Keywords | "up to 100 bytes" (help reference); "100 characters total" (marketing pages) | Comma separated, no spaces after commas; each keyword more than two characters; non-ASCII letters use more than one byte | VER, PP, SEARCH |
| What's New | 4000 characters | Not available for the first version; required for every later version | VER |
| Support URL | no limit stated | Required; must include protocol and lead to real contact information | VER |
| Marketing URL | no limit stated | Optional (requirement status not stated on page: unverified) | VER |

## 2. Screenshots

General (SHOT): 1 to 10 screenshots per device size; `.jpeg`, `.jpg` or `.png`; "Images can't include alpha channels or transparencies"; "you only need to provide screenshots for the highest required resolution. App Store Connect automatically scales them down for smaller device sizes."

| Device class | Accepted portrait sizes (landscape = swapped) | Status | Source |
|---|---|---|---|
| iPhone with Dynamic Island, medium | 1179×2556, 1206×2622 | Mandatory: "At least one screenshot for iPhone with Dynamic Island (medium display)"; the same page's table also says Face ID large scaled shots are used if this size is missing (page is internally inconsistent; treat as mandatory) | SHOT |
| iPhone with Dynamic Island, large | 1260×2736, 1290×2796, 1320×2868 | Optional; falls back to scaled Face ID large | SHOT |
| iPhone with Face ID, large | 1284×2778, 1242×2688 | "Required if app runs on iPhone and screenshots for iPhone with Dynamic Island (large display) aren't provided" | SHOT |
| iPhone with Face ID, medium | 1170×2532, 1125×2436, 1080×2340 | Scaled from Dynamic Island medium | SHOT |
| iPhone Duo outer / inner display | 1398×2034 / 2007×2853 | Listed with no requirement or scaling note; a third-party blog claims a mandate from April 2027: unverified | SHOT |
| iPhone Home Button sizes | 1242×2208, 750×1334, 640×1136, 640×960 | All scaled from the next larger class; irrelevant at iOS 18 minimum | SHOT |
| iPad 13" | 2064×2752, 2048×2732 | Mandatory: "Required if app runs on iPad" | SHOT |
| iPad 12.9", 11", 10.5", 9.7" | 2048×2732; 1668×2420, 1668×2388, 1640×2360, 1488×2266, 1512×2316; 1668×2224; 1536×2048 | Scaled from 13" (or the next larger class) | SHOT |
| Mac | 1280×800, 1440×900, 2560×1600 or 2880×1800 (16:10, landscape) | Mandatory: "Required for Mac apps" | SHOT |

| Content rule | Fact | Source |
|---|---|---|
| App in use | "more than half of screenshots show the app in use" per device set; 3 shots need 2 in use, 4 need 3 | 233 |
| Overlays | Text and image overlays allowed "as long as the primary app functionality in the screenshot isn't obscured" | 233, ARG 2.3.3 |
| Counts per device | May differ by device; one is enough if it shows the app in use | 233 |
| Spanning | "An image of an app in use can be displayed across multiple screenshots" | 233 |
| Audience | Screenshots must "adhere to a 4+ age rating even if your app is rated higher" | ARG 2.3.8 |
| Rights | "You are responsible for securing the rights to use all materials in your app icons, screenshots, and previews", and show "fictional account information instead of data from a real person" | ARG 2.3.9 |
| Other platforms | No "names, icons, or imagery of other mobile platforms" | ARG 2.3.10 |
| Device frames | No Apple rule found on the pages read: unverified | 233 |
| Upload statuses | Uploadable in Prepare for Submission, Invalid Binary, Rejected, Metadata Rejected, Developer Rejected; so screenshots on a live version change only with a new version, a custom product page or a PPO test | UPLOAD, CPP, PPO |

## 3. App previews

| Item | Fact | Source |
|---|---|---|
| Count | Up to 3 per device size and language, for iOS, macOS, tvOS, visionOS | PREV |
| Length | 15 s minimum, 30 s maximum | PREV |
| File | Max 500 MB; `.mov`, `.m4v`, `.mp4` (H.264, High Profile Level 4.0, 10-12 Mbps) or `.mov` ProRes 422 HQ; max 30 fps; stereo AAC 256 kbps, 44.1 or 48 kHz | PREV |
| iPhone resolution (all Face ID and Dynamic Island classes, and Duo) | 886×1920 portrait or 1920×886 landscape | PREV |
| iPad resolution (13", 11") | 1200×1600 portrait or 1600×1200 landscape | PREV |
| Mac | Supported; 1920×1080, landscape only | PREV, PP |
| Orientation, iOS | Landscape or portrait | PREV |
| Poster frame | Default at 5 s; shown when autoplay is off; cannot be edited after approval | PREV, UPLOAD |
| Footage | "previews may only use video screen captures of the app itself"; narration and video or textual overlays allowed | ARG 2.3.4 |
| Footage detail | "footage captured on device"; "must show only content within the app itself. Don't film people interacting with a device"; touch hotspots allowed; transitions must not imply missing functionality | PREVM |
| Third-party content | "Show only material you have the legal right to display... brands, or other intellectual property assets, ensure you have the appropriate licensing rights" (a preview recorded on youtube.com shows YouTube UI and creators' videos) | PREVM |
| Playback | Autoplay muted on the product page and in search results | PREVM, PP |
| Optional | Previews are optional | VER |
| Whether Safari with the extension running counts as "the app itself" under 2.3.4 | unverified (no Apple statement found; 2.3.4 names only Stickers and iMessage extensions as exceptions) | ARG |

## 4. "YouTube" in name, subtitle, keywords, screenshots

| Rule | Quote or fact | Source |
|---|---|---|
| Name must not lead with YouTube | "You must never use the YouTube name or any abbreviation, acronym, or variant of the word YouTube ... in conjunction with the overall name of your application"; forbidden examples "YouTube for Kids", "YouTube Education" | YTB |
| "for YouTube" allowed | "you may reference the fact that your app is for YouTube or works with YouTube", e.g. a "great app for YouTube" | YTB |
| Logo with name or description | "you must never use YouTube branding images in conjunction with the overall name or description of your application, product, or service" | YTB |
| Logo use | Only the listed logos, unaltered, fully visible; a logo inside an application "must link back to YouTube content" | YTB |
| Trade dress | No designs "that imitate YouTube's trade dress, including the look and feel of YouTube web design properties" | YTB |
| ToS-violating apps | "Never display a YouTube trademark on a site or app that violates the YouTube Terms of Service." | YTB |
| Scope of YTB | Written for "YouTube API Clients"; this extension is not one, so applicability is by analogy: unverified | YTB |
| YouTube UI in screenshots | No explicit rule on YTB; brand.youtube returned no policy text: unverified | YTB |
| 2.3.7 | "don't try to pack any of your metadata with trademarked terms, popular app names"; subtitles "should not include inappropriate content, reference other apps, or make unverifiable product claims" | ARG |
| Keywords | Do not use "Unauthorized use of trademarked terms" or "Competing app names"; "Improper use of keywords is a common reason for App Store rejections" | PP, SEARCH |
| Keywords duplication | "Don't repeat any words included in your app name, subtitle, or category" (so "YouTube" in the name already indexes it) | SEARCH |
| 4.1(c) | "You cannot use another developer's icon, brand, or product name in your app's icon or name, without approval from the developer." | ARG |
| 4.1(b) | Apps "which impersonate other apps or services" breach the Developer Code of Conduct | ARG |
| 5.2.1 | No third-party trademarks "without permission"; no "misleading, false, or copycat representations, names, or metadata" | ARG |
| 5.2.2 | Using or displaying a third-party service's content needs permission "under the service's terms of use. Authorization must be provided upon request." | ARG |
| Tension | 4.1(c) read literally bars "YouTube" in the name; live listings use "<Name> for YouTube" anyway (table in section 5); how App Review applies 4.1(c) to "for YouTube": unverified | ARG, listings |

## 5. Review risks for this kind of app

| Risk | Fact | Source |
|---|---|---|
| 4.4 disclosure | "clearly and accurately disclose what extensions are made available in the app's marketing text"; extensions "may not include marketing, advertising, or in-app purchases"; container "should include some functionality, such as help screens and settings interfaces" | ARG |
| 4.4.2 | Must run on current Safari; "may not interfere with System or Safari UI elements"; no "misleading content or code"; "should not claim access to more websites than strictly necessary" | ARG |
| 5.2.3 | No "ability to save, convert, or download media from third-party sources (such as Apple Music, YouTube...)"; "Streaming of audio/video content may also violate Terms of Use, so be sure to check" | ARG |
| 5.2.2 on ad skip and background play | YouTube lists both as paid Premium benefits: "Play videos in the background on your mobile device", "without interruptions by ads" | YTP, ARG |
| Ad blockers in guidelines | No guideline text names ad or content blockers; Apple's Safari Extensions category examples include "adblockers" | ARG, CAT |
| 2.3.1(a) | Features need specific Notes for Review; promoting things the app "does not actually offer" is grounds for removal | ARG |
| 2.3.7 claims | No "unverifiable product claims" in the subtitle | ARG |
| 2.5.4 | Background services only for intended purposes; applies to the container's background modes (none declared) | ARG |
| First-hand rejection reports for YouTube Safari extensions | None found in search: unverified | - |

Competitor wording live on the App Store (read 2026-12-02):

| App | Name / subtitle | Category, rating, price | Wording used | Source |
|---|---|---|---|---|
| Vinegar | "Vinegar - Tube Cleaner" / "Better video player" | Utilities, 4+, $1.99, Data Not Collected | "a Safari extension that replaces the YouTube player with a minimal HTML video tag"; "removes ads, restores picture-in-picture, and allows videos to play in the background when set to audio-only quality" | https://apps.apple.com/us/app/vinegar-tube-cleaner/id1591303229 |
| SponsorBlock for Safari | subtitle "Skip sponsorships on YouTube" | Productivity, 4+, $2.99, declares User Content and User ID linked to user | "THIS EXTENSION DOES NOT BLOCK NORMAL YOUTUBE ADS, ONLY SPONSORS INSIDE VIDEOS"; "only works on the YouTube website, not the YouTube app" | https://apps.apple.com/app/id1573461917 |
| HideShorts for YouTube | subtitle "Remove Shorts & Recommendation" | Utilities, 4+, $0.99, Data Not Collected | "Hide YouTube ads for a cleaner viewing experience"; "only a Safari extension and is not compatible with the YouTube app" | https://apps.apple.com/us/app/hideshorts-for-youtube/id6757431862 |
| Better Player for Youtube | subtitle "YouTube Ad Block & Focus Mode" | Entertainment, 4+, free, Data Not Collected | "An unskippable ad still has to play: Better Player does not break YouTube's playback to get around one"; "Better Player is a Safari extension" | https://apps.apple.com/us/app/better-player-for-youtube/id1592876082 |

| Observation from the four listings | Fact |
|---|---|
| "YouTube" in subtitle | 2 of 4 use it |
| Affiliation disclaimer | 0 of 4 carry one |
| Safari-only statement | 4 of 4 say it is a Safari extension; 2 add "not the YouTube app" |
| Ad claims | 3 of 4 state ad removal or hiding in the description; one puts "Ad Block" in the subtitle |
| Background play claim | 1 of 4 (Vinegar), qualified with a condition |
| Listing presence proves approval at some date only; it is not a current policy guarantee | unverified as precedent |

## 6. Required listing items

| Item | Fact | Source |
|---|---|---|
| Privacy policy URL | "Required for iOS and macOS apps"; must also be linked inside the app | INFO, ARG 5.1.1(i) |
| Policy content | Must state what data "if any" is collected, third-party sharing, retention and deletion | ARG 5.1.1(i) |
| Support URL | Required; real contact information | VER |
| Copyright | Required; format "2026 Name" (© added automatically) | VER |
| Privacy label: definition | "'Collect' refers to transmitting data off the device in a way that allows you and/or your third-party partners to access it for a period longer than what is necessary to service the transmitted request in real time" | PRIV |
| Privacy label: on-device | "Data that is processed only on device is not 'collected' and does not need to be disclosed" | PRIV |
| Privacy label: transient requests | Data "sent on a server call and not retained" need not be disclosed | PRIV |
| Privacy label: third parties | "Third-party partners" are vendors "whose code you've added to your app"; SponsorBlock and Return YouTube Dislike are servers called on user opt-in, not embedded code; whether their retention of video-ID lookups forces a disclosure: unverified (SponsorBlock for Safari declares data because it has user submissions and IDs) | PRIV, listing |
| Privacy label: web | "Data collected via web traffic must be declared, unless you are enabling the user to navigate the open web" | PRIV |
| Age rating | Required; set once, "applied across all platforms"; tiers 4+, 9+, 13+, 16+, 18+ | INFO, AGE |
| Age rating: capabilities asked | Unrestricted Web Access (16+), User-Generated Content, Social Media (13+), Messaging and Chat, Shared Location, Advertising, Parental Controls, Age Assurance | AGE |
| Unrestricted Web Access definition | "Users can navigate to any webpage within the app or freely browse the web. May include: embedded browser functionality or browser app." (container has none) | AGE |
| Advertising definition | "Paid promotion of products or services within the app" (none) | AGE |
| Competitor ratings | All four comparable extensions are 4+ | listings above |
| Categories | One primary, one optional secondary; primary "is particularly important for discoverability" and is indexed by search; Mac primary must match the Xcode setting | PP, SEARCH, INFO |
| Utilities | "Apps that enable the user to solve a problem or complete a specific task"; examples include "web browsing", "remote controls" | CAT |
| Productivity | "Apps that make a specific process or task more organized or efficient" | CAT |
| Photo & Video | "Apps that assist in capturing, editing, managing, storing, or sharing photos and videos" (does not describe playback control) | CAT |
| Safari Extensions | Listed in Apple's category comparison: "Apps that offer extensions to help enhance and customize the web browsing experience on Safari. For example: ... adblockers"; "The Extensions category on the App Store for iPhone, iPad, and Mac showcases Safari extensions, with editorial spotlights and top charts"; whether it is a selectable primary or secondary category in App Store Connect or assigned automatically: unverified | CAT, SAF |
| Category choice by facts | Utilities fits the definition and matches 2 of 4 competitors (Productivity 1, Entertainment 1); Photo & Video fits none of its definition; wrong category "may cause your app to be rejected" | CAT, PP, listings |

## 7. Product page optimisation

| Topic | Fact | Source |
|---|---|---|
| Search result contents | Name, subtitle, rating, and "up to three screenshots or app previews ... depending on the platform and image orientation" | SEARCH |
| Screenshots in search | "the first one to three images will appear in search results when no app preview is available" | PP |
| Portrait vs landscape | Apple gives no per-orientation count; third-party sources say 3 portrait or 1 landscape on iPhone: unverified | PP, https://appgrowthkit.com/blog/first-three-app-store-screenshots/ |
| Previews in search | Autoplay muted in search results; "up to three may appear in search results" | PREVM, ASSET |
| Search ranking inputs | "text relevance (matches for your app's title, subtitle, keywords, and primary category)" plus downloads, ratings and reviews | SEARCH |
| Not indexed | Promotional text; description keyword stuffing is discouraged ("Don't add unnecessary keywords to your description") | PP |
| App tags | LLM-generated from metadata, may show in search results | SEARCH |
| Creative assets (new) | Optional images or videos for the product page header and search results, on iOS 27 and iPadOS 27 or later; submitted standalone through Asset Library without a new version; if no search creative asset is set, "your In-App Events, app previews, and screenshots will appear"; not offered for Mac | ASSET, UPLOAD |
| Dark Mode | "consider including at least one screenshot" showing it | PP |
| Custom product pages | Up to 70, "for iPhone and iPad"; vary screenshots, promotional text, previews; unique URL; assignable keywords so the page appears in search for them; reviewed independently of app updates; deep links on iOS 18 or later | CPP |
| Product page optimisation tests | One test at a time, up to 3 treatments, up to 90 days; tests icons, screenshots, previews; alternate icons must ship in the binary; other treatments reviewed without a new version | PPO |
| In-app events | Must be "timely events that happen within your app" of a listed event type; no fit for a settings-only container | ARG 2.3.13 |
| Ratings prompt | Up to three prompts per 365 days; summary rating shows in search results per territory | PP |
