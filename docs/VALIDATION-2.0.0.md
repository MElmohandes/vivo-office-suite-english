# Validation record — 2.0.0 (vivo Office Suite 7.2.1)

Date: 2026-12-20. Tested application version: **7.2.1** (Windows).

## Archive and reproducible build verification

- **Original 7.2.1 input:** `420,749,082` bytes, SHA-256 `d0f66da5c541eb9974e5787713a27cc9cd3c8d4d605666f8fafeb196b61ce9a9`.
- **Localized 7.2.1 output:** `523,303,072` bytes, SHA-256 `d7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327`.
- **Portable recipe (`patches/7.2.1.json`):** `1,697,314` bytes, `82` changed entries (`79` replaced + `3` added helpers).
- **Reproducibility check:** `node src/patch.cjs` followed by `node tools/verify-archive.cjs` reproduced the exact `523,303,072`-byte archive and SHA-256 `d7c4423a...` byte-for-byte.
- **Integrity:** All **23,347 packed files** passed full-file and 4 MB block SHA-256 checks; **5,595 external unpacked entries** are retained unchanged.

## Static, locale, and syntax checks

- `package.json` inside the archive retains `"version": "7.2.1"`.
- `dist/electron/locales/zh_CN/framework.json`: all `484` keys localized, zero CJK values, 100% placeholder parity.
- Embedded renderer locale JSON modules across all 4 bundles (`renderer.js`, `camera-preview~notice-prompt.js`, `child-window.js`, `module-share-preview.js`): all `3,055` keys localized (including 17 new `7.2.1` `note` keys and 2 placeholder-preserving verification prompts), zero CJK values, 100% placeholder parity.
- TinyMCE `202612011420` (`zh_CN.js`, `zh_CN_in.js`): `334` keys each, zero missing keys or CJK values; `vnoteaipanel/plugin.min.js`: 5 fallback strings translated.
- Chunk translation pass: **`6,270` AST-safe edits** across `65` JS files (`2,294` context-anchored `7.0.6` literals, `133` context-anchored `7.0.6` expressions, `59` explicit `7.2.1` dynamic hooks, `3,784` broad AST-safe literals including `543` additional validated English translations).
- Full V8 compile check (`new vm.Script`) passed on all 4 unmasked large bundles (`renderer.js`, `child-window.js`, `module-share-preview.js`, `camera-preview~notice-prompt.js`).
- `main.js` contains only the single asynchronous `startup-os-info.cjs` call to `getOSInfo()`.
- `clickAppBtn` in `137.js` is **byte-identical** to stock `7.2.1` (`2a10bc3cddc2544673110ab3dd557ae980cd413081347ed12dd954093c55e3ab`).
- Post-rebuild audit of remaining priority CJK strings returned **zero** genuine UI strings in the top 20 (only holiday lookup keys handled by `ui-display.cjs`, sample/mock demo data, server-room metadata, and internal telemetry step descriptors).
- Automated regression suite (`npm test`): **50 / 50 tests passing**.

## Isolated staging runtime check

Tested with a copied staging runtime and isolated profile (no changes to the user's installed app during testing):

- Reported `currentVersion: 7.2.1` and loaded `framework.json` (`484` keys).
- Logged `launchTime: {"appReady":148,"appLaunchTotal":3426,"loadHTML":3249,"loadTransitionUI":494}` (**3.426 s**).
- Logged `checkout update send isWin7orWin8 type:11 and false, winArch 64` immediately without blocking on native hardware enumeration.
- Completed asynchronous `DragFile.getOSInfo2` after the UI had already finished loading.
- Zero `SyntaxError`, `ReferenceError`, or missing-module errors in main or renderer logs.
- Auto-updater reported `Update for version 7.2.1 is not available (latest version: 7.0.6, downgrade is disallowed).` (vivo's live Windows `latest.yml` feed still serves `7.0.6` even on stock `7.2.1`).

## Still pending manual verification

- Live connected-phone execution of **Phone Mirroring**, **File Manager**, **Keyboard Sharing**, **Backup & Restore**, **Screen Extension**, and **Desktop Mode**.
- **Biometrics / App Lock** and **Markdown export/import** workflows.
- Hosted **Cloud Services** screens with a signed-in account (Contacts, Browser, Spam blocking, Cloud Drive, Find Device).
- Visual layout inspection across all screens inside `7.2.1`.
