# Crossfire Command — Design QA

Source: docs/design/selected-design.png. Preview: http://127.0.0.1:4173/crossfire-launcher/de/.

## Evidence

Desktop and mobile screenshots and comparison sheets are saved in docs/design. Reference viewport: 1422 × 1106; actual capture: 1407 × 1094 (browser gutter cropped, no resizing). Additional checks: 1440, 768, 390 and 320 pixels.

## Resolved findings

- Mobile download now has a translated accessible name, covered by a regression test.
- Wrapped hero image uses responsive heights.
- Barlow semibold restores the selected headline proportions; Saira supports section headings.
- Desktop spacing brings all five installation steps into the reference viewport.
- At 320 pixels, header and quick links fit without horizontal overflow.

## Design and interaction checks

Dark charcoal, petrol and red hierarchy follows the selected concept. Local fonts, supplied space artwork and licensed Tabler icons are used. Genuine available images replace the illustrative launcher window; the approved five-step installation flow replaces the reference's four steps.

Verified DE/EN routes, language and anchor retention, search and empty results, checklist persistence/reset, troubleshooting navigation, report copying, image zoom and focus return, mobile menu and Escape. All eight localized routes fit at 320 pixels; desktop, tablet and mobile views were inspected. Browser error log was empty in tested flows. Thirteen automated tests cover content, routes, storage, search, support and generated links.

A temporary copy with module scripts omitted was verified at 320px: no horizontal overflow, visible navigation, hidden inactive progress controls. Direct #report links preserve their section when switching language. Forced clipboard failure was not exercised. Independent whole-branch review found no Critical issues; one Important and two Minor findings were fixed in a single follow-up pass. Unknown feature hashes now fall back to Updates.

**final result: passed**


## Feature pages and supplied screenshots

Eight dedicated feature pages per language and an overview reuse the existing site shell and guide content. Settings General/Graphics/Appearance, Logs, Account Manager/Backup, command-line help, Petrol style and three launcher dialogs are documented from owner-supplied images. Account IDs, signature and personal backup path are concealed in explicitly labeled privacy edits; original account images are not distributed. The owner-supplied offline capture documents Retry, available Single Player and disabled Multiplayer.

Verified the 18 new overview/detail routes at 320px without horizontal overflow; Settings also inspected at 390 and desktop, Account Manager and update dialog at desktop. Search finds Command line and links to its detail route. Language switching retains feature and section. Image dialog closes with Escape and returns focus to its invoking control. Mobile menu opens and closes. Tested browser error logs were empty. Automated link checks cover all 26 localized pages, legacy routes, root and repository prefix. All 15 tests passed. Independent review identified shell-specific command syntax; explicit Command Prompt and PowerShell guidance resolves it. Displayed path escaping corrected.

Windows first-launch help added in DE/EN without the supplied German screenshot, per owner preference. SmartScreen, UAC and Smart App Control are distinguished using Microsoft documentation; no launcher-specific elevation cause is asserted. Help sidebar and assistant link to the topic. Browser checked direct anchor, DE/EN section retention, 320px overflow, assistant route and unique DOM IDs; browser errors empty. All 16 automated tests passed, including support/static anchor collision coverage.

## Current maintenance snapshot — 2026-10-11

The current build has 28 localized pages plus the language entry and legacy guide. The suite has 18 passing tests. History includes 13 curated entries through 1.7.5, with release-tag provenance for 1.7.4 and 1.7.5. Expanded DE/EN account help covers imports, organization and actual error messages verified against source. Desktop import guidance was visually checked. Historical counts above refer to their earlier verification stages, not the current site. GitHub master was updated; live Pages publication remains unconfirmed.

## Launcher 1.8.0-beta — 2026-12-26

History shows 1.8.0-beta first with a Beta badge and a download button to the GitHub pre-release; the Updates article and feature page gain "An update did not finish" and "Test the beta version" (with the same download button); Settings gains "Network: connection and diagnostics"; Connection & offline gains the title-bar icon and network diagnostics sections. Feature workflows and the connection troubleshooting node mention the icon and diagnostics. `npm run build` and `npm test` (19 tests, including a new pre-release rendering test) passed. Browser checks are listed in the pull request.
