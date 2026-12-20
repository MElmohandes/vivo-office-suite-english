# Easy installation — ready-made app.asar

**Release `v2.0.0` is tested on vivo Office Suite 7.2.1 for Windows.** (If you are still on **7.0.6**, download [release `v1.0.1`](https://github.com/MElmohandes/vivo-office-suite-english/releases/tag/v1.0.1) instead.) No installer, Node.js, Git or commands are required. This patch translates the Chinese interface into English. First download and install the original **Windows application from [pc.vivo.com](https://pc.vivo.com/)**. The official app must be installed and working; the patch is a replacement resource file, not a standalone app.

> **Why in-app updates may show no update:** vivo's Windows auto-updater feed (`latest.yml`) still serves **`7.0.6`** even when running stock **`7.2.1`**. Download newer installers directly from [pc.vivo.com](https://pc.vivo.com/), and **never** reuse a `7.0.6` `app.asar` on a `7.2.1` installation (it reverts the displayed version to `7.0.6`).

## 1. Check the version

Open vivo Office Suite and check its About/version screen. **Release `v2.0.0`** matches **7.2.1**. Other versions and vendor builds have not been validated. If your version differs, do not replace its files with this archive.

## 2. Download

**[Download app.asar.zip](https://github.com/MElmohandes/vivo-office-suite-english/releases/download/v2.0.0/app.asar.zip)** from [release v2.0.0](https://github.com/MElmohandes/vivo-office-suite-english/releases/tag/v2.0.0).

Under **Assets**, choose **app.asar.zip** (about **142 MB**). Right-click the downloaded ZIP, choose **Extract All**, then open the extracted folder to find `app.asar`. The automatically generated **Source code (zip)** and **Source code (tar.gz)** files are developer downloads, not the ready-made app file.

Extract the ZIP using File Explorer; do not try to open the `app.asar` inside. Copy the extracted `app.asar`, rather than the ZIP, into the application folder. Make sure the replacement filename is exactly `app.asar`.

## 3. Fully close the app

Close every vivo Office Suite window. If its icon remains beside the Windows clock, right-click it and choose Exit/Quit. Closing the window alone may leave the app running.

## 4. Open the resources folder

Press **Windows + E** to open File Explorer. Paste this into its address bar and press Enter:

```text
C:\Program Files (x86)\pcsuite\resources
```

If you installed elsewhere, use that installation's `resources` folder. You should see `app.asar` and an `app.asar.unpacked` folder. If they are missing, check the folder before continuing.

Turn on **View → Show → File name extensions** in Windows 11, or **View → File name extensions** in Windows 10, so you see full filenames.

## 5. Back up the existing file

Rename the existing **app.asar** to **app.asar.backup**. Approve Windows administrator access if asked.

**If that backup already exists, keep it.** Use another name, such as `app.asar.backup-2`, for the current file. Never overwrite an older backup. You can also copy your original archive to a safe folder outside the installation.

## 6. Copy the English file

Copy the extracted **app.asar** from the extracted download folder into the `resources` folder. Approve administrator access if Windows asks. It should now contain:

```text
resources\
  app.asar             ← downloaded English file
  app.asar.backup      ← previous file (or your chosen backup name)
  app.asar.unpacked\   ← existing folder, kept in place
```

**Change only app.asar.** Keep the unpacked folder and all other application files in place.

## 7. Start the app

Open vivo Office Suite normally. Confirm English navigation/settings, version **7.2.1**, and your phone connection. Open the cloud services you use; reopen a service if it kept an old page open.

## Restore your previous version

1. Fully close the app and its tray process.
2. Rename the English `app.asar` to a spare name, such as `app.asar.english-disabled`. Choose another name if it already exists.
3. Rename your actual backup, such as `app.asar.backup`, back to **app.asar**.
4. Start the app again.

No account/profile deletion is needed. Keep `app.asar.unpacked` in place.

## Optional download verification

The extracted **`app.asar` (`v2.0.0` for `7.2.1`)** is **523,303,072 bytes**. Its SHA-256 (not the ZIP hash) is:

```text
d7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327
```

The release ZIP (`app.asar.zip`, **148,493,355 bytes**) has SHA-256:

```text
315f168e9104be0431b3ddd2d72e630e3a6e3fe0a85e720a7acb9dc5d441699d
```

The release's `SHA256SUMS.txt` lists both checksums. Optionally check in PowerShell:

```powershell
Get-FileHash -LiteralPath "$env:USERPROFILE\Downloads\app.asar" -Algorithm SHA256
```

The original tested `7.2.1` archive was **420,749,082 bytes** with SHA-256 `d0f66da5c541eb9974e5787713a27cc9cd3c8d4d605666f8fafeb196b61ce9a9`. The optional [source builder](BUILD-FROM-SOURCE.md) enforces the exact original hash automatically.

## Common problems

| Problem | Action |
| --- | --- |
| Access denied/file in use | Exit the app/tray; approve administrator access when copying. |
| App still shows 7.0.6 after updating | You copied a `7.0.6` `app.asar` onto a `7.2.1` install. Replace it with `v2.0.0` (`app.asar` for `7.2.1`). |
| In-app Check for Updates finds nothing | vivo's Windows `latest.yml` feed still serves `7.0.6` even on stock `7.2.1`; download updates manually from [pc.vivo.com](https://pc.vivo.com/). |
| App does not start | Restore the backup; check version, download hash and resources folder. |
| Filename is app (1).asar or app.asar.asar | Show filename extensions and rename to exactly `app.asar`. |
| Some Chinese remains | Reopen the service, verify the installed file hash and report a sanitized screenshot. |
| Prefer to build/verify it yourself | Use [Build from source](BUILD-FROM-SOURCE.md) to reproduce the exact archive. |
