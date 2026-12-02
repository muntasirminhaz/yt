---
name: xcode-headless-build
description: Build, run, test, archive and export the Safari extension app from the command line without the Xcode GUI - scripts/ first, then xcodebuild, simctl and devicectl with DEVELOPER_DIR; destinations, product paths, signing modes, enabling the extension, log filtering. Use for any build, run, simulator, device, archive, signing or xcodebuild question.
---

# Xcode headless build, run and release

Everything here was verified on this Mac on 2026-11-02 with Xcode 27.2 unless marked otherwise. The developer never opens the Xcode GUI; `xcode-select` points at Command Line Tools, so every Apple tool call carries `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`. The scripts set it for you.

## Workflow

1. Use a script. They set `DEVELOPER_DIR`, pass `-quiet`, write the full log to `.atlas/tmp/build/`, and print one result line plus errors.
2. Only when a script does not cover the case, run the raw command from `references/commands.md` with the same prefix, redirect to `.atlas/tmp/build/<name>.log`, and grep the log.
3. After any change to `Commander.xcodeproj/project.xcproj`, run `xcrun xcprojformatter --update Commander.xcodeproj` and `xcodebuild -list` before building.
4. Never read a whole xcodebuild log into context; `grep -E 'error:|warning:|BUILD'` or `xcbeautify --quiet < log`.

| Task | Command | Output |
|---|---|---|
| Build macOS | `scripts/build.sh macos [Debug\|Release]` | `.atlas/tmp/build/DerivedData/Build/Products/<Config>/Commander.app` |
| Build macOS ad-hoc signed | `SIGN=adhoc scripts/build.sh macos` | same path, entitlements applied, `Signature=adhoc` |
| Build iOS Simulator | `scripts/build.sh ios` | `.../Products/<Config>-iphonesimulator/Commander.app` |
| Run in macOS Safari | `scripts/run-mac.sh` | builds ad-hoc, launches once, prints Safari steps |
| Run in iOS Simulator | `scripts/run-ios-sim.sh [Debug] [name-substring]` | boots, installs, launches, opens m.youtube.com |
| Run on a connected iPhone or iPad | `scripts/run-ios-device.sh [Debug\|Release] [name-substring]` | team-signed build, `devicectl` install and launch; device unlocked and paired |
| Live checks on real YouTube | `safaridriver -p 4444`, then `node tests/live/run.mjs [check…]` | quit Safari first; `ios.mjs` and `ipad.mjs` drive simulators |
| Tests | `scripts/test.sh [js\|swift\|all]` | node:test now; `xcodebuild test` once a test target exists |
| Lint | `scripts/lint.sh [--fix]` | ESLint + swift-format (repo `.swift-format`, 4 spaces) |

Project facts the commands depend on: project `Commander.xcodeproj`; schemes `Commander (iOS)` and `Commander (macOS)` (auto-created, not shared); targets `Commander (iOS)`, `Commander (macOS)`, `Commander Extension (iOS)`, `Commander Extension (macOS)`; bundle IDs `com.cyberm3.commander` and `com.cyberm3.commander.Extension`; deployment targets iOS 17.0 and macOS 14.0.

## Destinations

- macOS: `-destination 'platform=macOS,arch=arm64'`.
- iOS Simulator, generic (build only): `-destination 'generic/platform=iOS Simulator'`.
- iOS Simulator, specific (build, install, launch): `-destination "platform=iOS Simulator,id=<UDID>"`. Device names differ per runtime (the 27.2 runtime has iPhone 18 Pro, the 26.5 runtime has iPhone 17 Pro), so look up the UDID with `xcrun simctl list devices available` or `xcodebuild -showdestinations -scheme "Commander (iOS)"` instead of guessing a name.
- Physical device: `-destination 'generic/platform=iOS'` for an archive; install with `xcrun devicectl` (needs a signing team, see `references/signing-and-archive.md`).

## Signing modes

| Mode | When | How |
|---|---|---|
| none (`CODE_SIGNING_ALLOWED=NO`) | Simulator builds, CI-style compile checks | default in `scripts/build.sh` |
| ad-hoc ("Sign to Run Locally") | Running the macOS app so the sandbox and App Group entitlements apply | `SIGN=adhoc`, sets `CODE_SIGN_IDENTITY=-` with manual style and no team |
| team (automatic signing) | Real devices, TestFlight, App Store | `SIGN=auto`: uses the `DEVELOPMENT_TEAM` in the project with `-allowProvisioningUpdates -allowProvisioningDeviceRegistration`; `scripts/run-ios-device.sh [Debug\|Release] [name-substring]` builds this way, installs and launches on a connected iPhone or iPad |

The project team is the paid Developer Program team `NRZ49VJVL5` ("Rizvi Ahmed"). Verified 2026-11-30: `SIGN=auto scripts/build.sh macos` signs app and extension with that team. `scripts/run-ios-device.sh` registered the iPhone, got one-year profiles and installed the app; launch fails while the phone is locked, and if the script reports no connected device, `xcrun devicectl device info lockState --device <UDID>` brings the tunnel up. Apple Distribution and Mac Installer Distribution certificates exist since 2026-12-03; archive and App Store export of both platforms verified that day (`references/signing-and-archive.md`). A second identity from the free personal team `3YD5LQ56PJ` is also in the keychain; its 7-day profiles are obsolete.

## Enabling the extension after a build

- macOS: launch the app once (`open <Commander.app>`), then in Safari: Settings > Advanced > "Show features for web developers"; Settings > Developer > "Allow unsigned extensions" (resets every time Safari quits); Settings > Extensions > tick it; grant youtube.com when the toolbar item asks. Check registration with `pluginkit -mAvvv -p com.apple.Safari.web-extension`.
- iOS Simulator: after `simctl install` and `launch`, Settings > Apps > Safari > Extensions > Commander Extension > Allow Extension, then allow youtube.com in Safari.
- JavaScript edits need a rebuild (resources are copied into the `.appex`); on macOS, Safari's Settings > Developer > "Add Temporary Extension…" pointed at `extension/` gives a Reload button without rebuilding.

## Read next

| Need | Reference |
|---|---|
| Every raw command with the prefix, flags and this repo's names | `references/commands.md` |
| Simulator selection, boot, install, launch, logs, screenshots | `references/simulator-workflow.md` |
| Ad-hoc versus team signing, archive, export plist, upload path | `references/signing-and-archive.md` |
| Build or run failures and their fixes | `references/troubleshooting.md` |
| Runbook with the manual Safari clicks and what is verified | `.atlas/runbooks/build-run-debug.md` |
