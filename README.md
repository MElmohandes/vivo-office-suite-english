# Chinese vivo Office Suite — English localization

A community patch that translates the **Chinese interface into English** for **vivo Office Suite 7.2.1 on Windows** (with the legacy **7.0.6** recipe retained), including its hosted cloud service screens and a startup responsiveness fix.

**Patch release:** 2.0.0 · **Tested application:** 7.2.1 · **Legacy recipe:** 7.0.6 (`v1.0.1`) · **Test phone:** vivo X300 Pro

This is an independent community project, unaffiliated with vivo. Download and install the original Windows application from **[pc.vivo.com](https://pc.vivo.com/)** before applying this patch. The source repository provides hash-locked patch recipes, localization helpers, dictionaries and tests. GitHub Releases also provides a ready-made modified `app.asar`; the official installer, external native binaries and personal profiles are not bundled.

## Version 2.0.0 — vivo Office Suite 7.2.1 support

- **Full native port to `7.2.1`:** Built directly from the untouched stock `7.2.1` archive (`app.asar`), so the running app stays genuine **7.2.1** with no version mismatch or reverted UI.
- **Complete translation coverage:**
  - `484` framework locale keys (`locales/zh_CN/framework.json`)
  - `3,055` embedded renderer locale keys across all 4 bundles (`renderer.js`, `camera-preview~notice-prompt.js`, `child-window.js`, `module-share-preview.js`), including 17 new `7.2.1` `note` keys and 2 placeholder-preserving account-verification prompts
  - `334` TinyMCE `202612011420` keys (`zh_CN.js` and `zh_CN_in.js`) + `vnoteaipanel` fallbacks + all 7 HTML files
  - `511` reviewed cloud webview labels (`webviewPreload.js`, `cloud-ui-english.cjs`, `171.js`)
  - **`6,270` AST-safe chunk edits** across `65` JS files (`79` archive replacements + `3` helpers), masking embedded `JSON.parse(...)` locale payloads verbatim and adding **`543` new English translations** for `7.2.1` UI (Biometrics/App Lock, Markdown export/import, Recorder AI Insights/Summary, Calendar/To-do forms, Backup/Restore progress, Cloud dialogs)
- **Startup responsiveness fix updated for `7.2.1`:** Patched all **4** synchronous native `getOSInfo()` call sites — including the **new 4th call inside `checkUpdate()`** — achieving a **3.43 s** isolated staging launch (`appLaunchTotal: 3426 ms`).
- **Launch buttons & data safety preserved:** `clickAppBtn` dispatch in `137.js` is **byte-identical** to stock `7.2.1`. `IS_EXPORT: false`, internal IDs, GUIDs, time-zone IDs/offsets, and custom names are preserved.
- **Legacy `7.0.6` kept intact:** `patches/7.0.6.json` (`v1.0.1`) remains available; `src/patch.cjs` and `tools/verify-archive.cjs` automatically select the matching recipe by SHA-256.

> **Important note on in-app updates:** vivo's Windows auto-updater feed (`https://pcsuite-api.vivo.com/version/upgrade/detail/windows/latest.yml`) still serves **`7.0.6`** even when running unmodified stock **`7.2.1`**. In-app *Check for Updates* will report no updates on both versions. Download newer installers directly from **[pc.vivo.com](https://pc.vivo.com/)**, and **never** copy a `7.0.6` `app.asar` into a `7.2.1` installation (it reverts the displayed version to `7.0.6` and creates a mismatched hybrid).

See the [2.0.0 validation record](docs/VALIDATION-2.0.0.md) and the [1.0.1 validation record](docs/VALIDATION-1.0.1.md).

## What changes

| Area | English coverage | Verification |
| --- | --- | --- |
| Desktop interface | Navigation, settings, connection prompts, Notes, Calendar, To-dos, Recorder (incl. AI Insights/Summary), Albums, Documents, Markdown export/import, Biometrics/App Lock and shared dialogs | Static/AST/V8 checks, helper tests, isolated `7.2.1` staging launch (`3.43 s`) |
| Contacts | Sidebar, search, loading state, new/import/export menus | Real hosted screen check on `7.0.6`; reload persistence |
| Browser | Bookmark navigation, fixed labels, empty state and Trash | Real hosted screen check on `7.0.6`; reload persistence |
| Spam blocking | Blocklist, Allowlist, counts, deleted lists and empty states | Real hosted screen check on `7.0.6` |
| Cloud Drive | Sidebar, search, toolbar, sort menu and empty states | Real hosted screen check on `7.0.6` |
| Find Device | Device panel, fixed controls and map mode UI | Real hosted screen check on `7.0.6`; redirect/reload persistence |
| Startup | Moves slow native hardware collection off the main process (all 4 sites in `7.2.1`) | Regression tests and measured isolated `7.2.1` staging launch (`3.43 s`) |

Cloud localization uses **511 fixed labels**, reviewed selectors and a mutation observer. It targets reviewed HTTPS service routes on `yun.vivo.com.cn` and `find.vivo.com.cn`. It preserves user content such as contact names, custom groups, bookmarks, filenames, folders, device names and map labels. It does not send page contents to a translation service.

The domestic backend setting remains `IS_EXPORT: false`. Region checks, authentication and device compatibility rules remain in place.

## Screenshots

Real screenshots from localization testing (`7.0.6` captures) and user-supplied captures. These show the original Chinese interface and the translated English interface; no generated mockups are used.

### Home screen

![English home screen with device connection and cloud-service shortcuts](docs/screenshots/home-english.png)

### Device connectivity settings

![English device connectivity settings with clipboard and handoff options](docs/screenshots/device-connectivity-english.png)

The two screenshots above were supplied by the user; the account-name redaction is preserved.

### Cloud services and Chinese/English comparison

| Contacts — original Chinese | Contacts — translated English |
| --- | --- |
| ![Contacts in the original Chinese interface](docs/screenshots/contacts-chinese.png) | ![Contacts translated into English, including its create menu](docs/screenshots/contacts-english.png) |

| Browser — translated English | Spam blocking — translated English |
| --- | --- |
| ![Browser navigation translated into English](docs/screenshots/browser-english.png) | ![Spam blocking with English Blocklist and Allowlist labels](docs/screenshots/spam-blocking-english.png) |

The Contacts capture retains the known **Loading…** state; localization does not fix the hosted data-loading issue. Empty lists illustrate UI translation, not populated-data or transfer execution tests. Click an image to inspect it at full size. Find Device location captures and account details are excluded.

## Easy installation — no installer or commands

First download and install the **Windows software from [pc.vivo.com](https://pc.vivo.com/)**. Check the installed version: **release `v2.0.0`** is for **vivo Office Suite 7.2.1**. (If you are still on **7.0.6**, use [release `v1.0.1`](https://github.com/MElmohandes/vivo-office-suite-english/releases/tag/v1.0.1) instead.) No Node.js or developer tools are needed for the ready-made download.

1. **[Download app.asar.zip (v2.0.0 for 7.2.1)](https://github.com/MElmohandes/vivo-office-suite-english/releases/download/v2.0.0/app.asar.zip)** (about 142 MB). Right-click the downloaded ZIP, choose **Extract All**, and use the `app.asar` inside. Choose this asset rather than Source code (zip).
2. Fully exit vivo Office Suite, including its icon beside the Windows clock.
3. Open `C:\Program Files (x86)\pcsuite\resources` in File Explorer (or your actual installation folder).
4. Rename the existing `app.asar` to `app.asar.backup`. If that backup name already exists, keep it and choose a new backup name.
5. Copy the extracted `app.asar` into that folder. Approve Windows administrator access if prompted.
6. Restart vivo Office Suite.

**Keep `app.asar.unpacked` and every other installed file in place.** To undo the change, exit the app, move the English archive aside and rename your backup back to `app.asar`.

The [beginner installation guide](docs/INSTALLATION.md) explains filename extensions, safe backups, optional checksum verification and troubleshooting. Advanced users can [build from source](docs/BUILD-FROM-SOURCE.md) to reproduce the exact same archive.

## Compatibility and checksums

The ready-made files were built and verified against the exact original vendor archives below. The optional source builder accepts only those exact originals and selects the matching recipe automatically.

| App version | Patch release | Role | Size (bytes) | SHA-256 |
| --- | --- | --- | ---: | --- |
| **7.2.1** | **2.0.0** | Original input | 420,749,082 | `d0f66da5c541eb9974e5787713a27cc9cd3c8d4d605666f8fafeb196b61ce9a9` |
| **7.2.1** | **2.0.0** | Ready-made English `app.asar` | 523,303,072 | `d7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327` |
| **7.2.1** | **2.0.0** | Release download `app.asar.zip` | 148,493,355 | `315f168e9104be0431b3ddd2d72e630e3a6e3fe0a85e720a7acb9dc5d441699d` |
| 7.0.6 | 1.0.1 | Original input (legacy) | 365,088,330 | `35ffb46ab7979ddc5250c66393dd6fb35210739dab4fd125a94462f72a7f96e0` |
| 7.0.6 | 1.0.1 | English `app.asar` (legacy) | 394,512,990 | `485091ea92b4c3ce3afa1eb7b5eda4678272f14793f6b204c83de96d7c24fb2b` |

Other vivo versions, macOS, Linux, other phone models and other vendor repackagings have not been validated. Do not mix `7.0.6` and `7.2.1` archives.

## Test status and limitations

The **7.2.1 (`v2.0.0`)** output contains **23,347 verified packed files**, with **5,595 external unpacked entries retained**. `patches/7.2.1.json` reproduces the exact archive byte-for-byte and passes full-file + 4 MB block integrity verification. All 4 unmasked large bundles pass `new vm.Script` V8 compile checks, and the public suite passes **50 tests**.

- In `7.2.1`, isolated staging launch (`appLaunchTotal: 3426 ms`, async `DragFile.getOSInfo2`, zero syntax/reference/missing-module errors) is verified. Live connected-phone checks (**Phone Mirroring**, **File Manager**, **Keyboard Sharing**, **Backup**, **Screen Extension**, **Desktop Mode**), **Biometrics / App Lock**, **Markdown export/import**, and signed-in **Cloud Services** screens in `7.2.1` still need manual verification.
- Contacts retained a pre-existing persistent **Loading…** state during prior `7.0.6` live checks. This patch translates it; it does not fix the hosted data-loading problem.
- Unvisited error dialogs, future hosted-site changes, embedded artwork branding and separate native/AI components may still contain Chinese.
- vivo's Windows auto-updater feed (`latest.yml`) still reports `7.0.6` as the latest version even on stock `7.2.1`.

## Development

```powershell
npm test
```

No npm dependencies or install step are required. See [architecture](docs/ARCHITECTURE.md), [contributing](CONTRIBUTING.md) and the [changelog](CHANGELOG.md). Public CI runs synthetic/archive safety tests and helper regressions; the proprietary application is not available in CI.

## Project contents

```text
src/patch.cjs          Portable archive patch builder (auto-selects 7.2.1 or 7.0.6)
src/runtime/           Runtime helpers included in the tested patches
src/cloud/             Hosted-page translation engine and reviewed configuration
patches/7.2.1.json     Hash-locked byte-copy/insert recipe for 7.2.1 (v2.0.0)
patches/7.0.6.json     Hash-locked byte-copy/insert recipe for 7.0.6 (v1.0.1 legacy)
translations/          Reviewed local (incl. 7.2.1 additions) and cloud translation data
test/                  Portable regression tests
tools/                 Recipe generation and archive verification
docs/                  Installation, architecture, release notes and validation records
```

## Reporting problems

Open an issue with the app version, patch version, affected screen, reproduction steps and sanitized screenshots. Remove account identifiers, phone numbers, personal file contents, precise locations, cookies and tokens. Never attach a signed-in Electron profile or raw Find Device capture.

See [security reporting](SECURITY.md) for sensitive findings and [third-party notices](THIRD_PARTY_NOTICES.md) for ownership and licensing boundaries.
