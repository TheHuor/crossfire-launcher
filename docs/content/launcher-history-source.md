# Launcher history editorial source

Source: local D:/Dev/Projects/CrossfireLauncher/CHANGELOG.md, reviewed 2026-10-11. Remote: TheHuor/CrossfireGameLauncher. Public GitHub access returned 404; publication status is not independently verified. Website dates are attributed to the changelog, not claimed as verified GitHub publication timestamps.

Included player-relevant entries: 1.7.7, 1.7.6, 1.7.5, 1.7.4, 1.7.3, 1.7.2, 1.7.1, 1.7.0, 1.6.0, 1.5.0, 1.4.0, 1.3.0, 1.2.0, 1.0.0, 0.9.1.

Version 1.1.0 (2026-07-09) is omitted because its notes describe internal architecture, testing and build tooling, with no separate player-facing change. Unreleased and Release Template are excluded. No local uncommitted code changes are treated as released features. No new Crossfire missions, ships, tournaments or game modes are inferred from launcher updates. Performance gains are qualified to avoid applying HDD measurements to every system.

## Version 1.7.4
Tag v1.7.4, dated 2026-10-11, points to 6d9cf18033a15d4fd2b9a267ecb7d4a4ebbc1b99. CHANGELOG.md at this tag has no 1.7.4 heading. Player notes were verified against commits 0a190e9 (native graphics library search isolation) and bf7bfdd (active-window title animation). Internal test and documentation changes omitted. Commit 3fe3763 is after the tag and excluded. Date is the annotated tag date; remote release publication not independently verified.

## Version 1.7.5
Annotated tag v1.7.5 dated 2026-10-11. Player-facing changes verified against 3fe3763, included in the tag: preserve last known installation key when saving accounts; restore missing/empty registry key during account registry refresh without replacing an existing key; log presence only. CHANGELOG has no 1.7.5 section. No promise of recovering a key without a saved value.

## Version 1.7.6
Changelog and annotated tag v1.7.6 dated 2026-10-12. Verified player-facing registry-view fix against commit 2e1d3b5. Internal test-runner dependency update omitted. The current changelog also documents 1.7.4 and 1.7.5; earlier notes above record the evidence available when those entries were first written.

## Version 1.7.7
Changelog and annotated tag v1.7.7 dated 2026-10-25 (tag commit 78e5691). Player-facing changes: robust launcher self-update (wait for old process, retry locked files, keep staging on failure), updater result in launcher.log, non-ASCII/`%` install paths, no crash dump when the launcher terminates the game itself, real Windows version and compatibility-mode warning in log and support package. Duplicate shadow manager fix, crash-monitor attach logging and dependency updates omitted as internal.

## Version 1.8.0-beta
Pre-release. Built by the launcher's release workflow from CrossfireGameLauncher master `ee25784` (tag v1.8.0-beta in that repository, kept as a draft there) on 2026-12-26 and published as a GitHub pre-release in this repository: https://github.com/TheHuor/crossfire-launcher/releases/tag/v1.8.0-beta (AES-encrypted x86 ZIP for all players, SHA256SUMS.txt; the x64 build was removed on request). The site reveals the direct download link only after a beta code whose SHA-256 matches `links.betaCodeSha256`; the code is also the ZIP password and is distributed by the launcher team, never stored in this repository. Notes are based on the `[Unreleased]` section of CHANGELOG.md at that commit (PRs #176–#197). Player-facing changes: verified game-file replacement and durable Multiplayer block after incomplete updates with Single Player consent, title-bar connection status, Settings → Network (connection mode, network diagnostics, restore defaults), adaptive downloads and Cloudflare challenge handling, launcher-applied self-updates with rollback, themed tooltips. Security hardening, dependency updates and internal fixes are not listed separately. The side-by-side test installation (GameLauncher.exe next to Freelancer.exe in EXE) matches how the launcher was checked against a real installation during development; it is not a supported replacement path for the regular launcher. Replace this entry with 1.8.0 when the regular release is published.

## Version 1.8.0-beta.2
Pre-release. Tag v1.8.0-beta.2 on CrossfireGameLauncher master `43ae908` (adds #199 and #200 to beta 1), built by the release workflow on 2026-12-26 and published here as an AES-encrypted x86 ZIP: https://github.com/TheHuor/crossfire-launcher/releases/tag/v1.8.0-beta.2. The history entry was renamed from 1.8.0-beta and gained one note for the beta 2 changes (Ray ID for downloads that break off after a successful start; log line naming the parallel-download limit as an upper bound). Same beta code as beta 1.

## Version 1.8.0-beta.3
Pre-release. Tag v1.8.0-beta.3 on CrossfireGameLauncher master `831f821` (adds #201 and #202 to beta 2), built by the release workflow on 2026-12-26 and published here as an AES-encrypted x86 ZIP: https://github.com/TheHuor/crossfire-launcher/releases/tag/v1.8.0-beta.3. The history entry was renamed from 1.8.0-beta.2 and gained one note for the beta 3 changes (no 15-second pause when one HTTP/2 connection breaks; real version in the User-Agent). Same beta code.

## Version 1.8.0-beta.5
Pre-release. Tag v1.8.0-beta.5 on CrossfireGameLauncher master `c9a1176` (adds #207 and #208 to beta 4), built by the release workflow on 2026-12-30 and published here as an AES-encrypted x86 ZIP: https://github.com/TheHuor/crossfire-launcher/releases/tag/v1.8.0-beta.5. The history entry was renamed from 1.8.0-beta.4 and gained one note for the beta 5 changes (Wine Gecko preferred over WebView2; no black shadow frame). Same beta code. The flickering was reported with Proton-CachyOS 11.0 and not reproduced, so the texts say "should fix". Checked: the x86 build with Wine 11 and the 32-bit Gecko. The screenshots still show beta 4.

## Version 1.8.0-beta.4
Pre-release. Tag v1.8.0-beta.4 on CrossfireGameLauncher master `0461956` (adds #205 and #206 to beta 3), built by the release workflow on 2026-12-30 and published here as an AES-encrypted x86 ZIP: https://github.com/TheHuor/crossfire-launcher/releases/tag/v1.8.0-beta.4. The history entry was renamed from 1.8.0-beta.3 and gained two notes for the beta 4 changes (Linux/Wine support; updates with linked or mounted game folders and the downloaded amount). Same beta code. The Linux guide (`linux` article and feature page) is based on `docs/linux.md` in the launcher repository. Checked there: Wine 10, Wine 11 and GE-Proton 11 on Ubuntu 24.04 with X11; the published x86 build with Wine 11, started directly and through Lutris 0.5.14 (DXVK off), including the installation and use of the Gecko news view with a recorded news page. The real game and Wayland were not tested. The two Linux screenshots come from this test and are cropped to the launcher window.
