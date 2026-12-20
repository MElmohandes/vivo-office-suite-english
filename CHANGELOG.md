# Changelog

## 2.0.0 — 2026-12-20

Full port of the English localization and startup responsiveness fix to **vivo Office Suite 7.2.1** for Windows, while retaining `patches/7.0.6.json` for legacy `7.0.6` builds.

- Built directly from the untouched stock **7.2.1** archive (`d0f66da5...`), preserving genuine `7.2.1` version/features instead of reusing a `7.0.6` archive.
- Ported the startup fix to all **4** synchronous native `getOSInfo()` call sites in `7.2.1`, including the new 4th call inside `checkUpdate()` (replaced with fast `process.getSystemVersion()` + architecture checks while retaining `isWin7orWin8` and `winArch` headers). Isolated staging launched in **3.43 s** (`appLaunchTotal: 3426 ms`).
- Localized `locales/zh_CN/framework.json` (`484` keys), all 8 embedded renderer locale modules across all 4 bundles (`3,055` keys each, including 17 new `note` keys and 2 placeholder-preserving verification prompts), TinyMCE `202612011420` (`334` keys × 2 + `vnoteaipanel` fallbacks), all 7 HTML files, and `511` cloud webview labels (`171.js` + `webviewPreload.js`).
- Applied **`6,270` AST-safe chunk edits** across `65` JS files (`79` archive replacements + `3` helpers), masking embedded `JSON.parse(...)` locale payloads verbatim in the 4 large bundles and adding `543` additional English translations covering new `7.2.1` UI (Biometrics/App Lock, Markdown export/import, Recorder AI Insights/Summary, Calendar/To-do, Backup/Restore, Cloud dialogs).
- Kept `clickAppBtn` launch-button dispatch in `137.js` **byte-identical** to stock `7.2.1`.
- Added hash-locked `patches/7.2.1.json` (1.62 MB, 82 changed files) with automatic `7.2.1` / `7.0.6` manifest selection in `src/patch.cjs` and `tools/verify-archive.cjs`, and removed the obsolete one-time `v1.0.1` publisher workflow.
- Added note documenting that vivo's Windows auto-updater feed (`latest.yml`) still serves `7.0.6` even on stock `7.2.1`.

Verified with full ASAR integrity (`23,347` packed + `5,595` unpacked entries), V8 compile checks on all 4 unmasked large bundles, byte-identical source rebuild, `50` passing automated tests, and an isolated staging launch. Live connected-phone, Biometrics/App Lock, and Cloud account tests remain pending manual verification.

## 1.0.1 — 2026-10-26

- Restore six internal action enum lookups so mirroring/file-manager buttons reach the original vendor dispatch paths.
- Protect computed property and object keys from literal translation.
- Translate calendar form selected reminders, built-in event/to-do categories and time-zone labels at the display boundary.
- Fix the date pickers displaying concatenated year/month/day words.
- Add 30 regression tests and regenerate the hash-locked patch and upgrade recipes.
- Preserve custom names, serialized reminder values, category GUIDs and time-zone IDs/offsets.

The actual dispatch method matches the original vendor method. New native feature execution and visual layout checks remain pending; automated fixtures do not establish live phone operation.

## 1.0.0 — 2026-10-23

Initial public patch release, tested on vivo Office Suite **7.0.6** for Windows.

- English local navigation, settings, module display text and dynamic date/folder labels.
- Fixed synchronous native OS-information calls that delayed startup in the test environment.
- English Contacts, Browser, Spam blocking, Cloud Drive and Find Device interfaces using 511 reviewed cloud labels.
- Scoped hosted-page translation with user-content exclusions and Find Device redirect handling.
- Portable dependency-free, hash-locked archive reconstruction with complete packed integrity verification.
- Installation, backup, rollback, architecture, compatibility and validation documentation.
- Portable helper/archive regression tests and CI configuration.

The public release packages the final internal cloud pass (pass 3), with the earlier local UI and startup changes included. It does not fix hosted Contacts data loading or establish support for a different app build.
