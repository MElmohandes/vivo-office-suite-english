# Build from source — advanced option

For the ready-made download with no build tools, use [Easy installation](INSTALLATION.md).

## Requirements

- Windows with the official vivo Office Suite **7.2.1** (or legacy **7.0.6**) installed and working.
- The original unmodified archive whose SHA-256 matches the table below. Download the official Windows software from [pc.vivo.com](https://pc.vivo.com/) and confirm the supported version/hash. No vendor installer is redistributed here.
- Node.js **20+**, a writable working folder, approximately 2 GB free disk space, and administrator access to replace a file under Program Files.
- Your existing compatible phone/account and network connection for online features.

The tested installation path is `C:\Program Files (x86)\pcsuite`. Substitute your actual folder if installed elsewhere.

## Supported tested originals

| App version | Patch release | Original input SHA-256 | Output size (bytes) | Output SHA-256 |
| --- | --- | --- | ---: | --- |
| **7.2.1** | **2.0.0** | `d0f66da5c541eb9974e5787713a27cc9cd3c8d4d605666f8fafeb196b61ce9a9` | 523,303,072 | `d7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327` |
| 7.0.6 | 1.0.1 | `35ffb46ab7979ddc5250c66393dd6fb35210739dab4fd125a94462f72a7f96e0` | 394,512,990 | `485091ea92b4c3ce3afa1eb7b5eda4678272f14793f6b204c83de96d7c24fb2b` |

`src/patch.cjs` and `tools/verify-archive.cjs` automatically select the matching recipe (`patches/7.2.1.json` or `patches/7.0.6.json`) by SHA-256. You can also pass an explicit manifest path as a third argument to `src/patch.cjs`.

## 1. Preserve the original

Before the first installation, fully exit the app and its tray icon. In a normal PowerShell window:

```powershell
New-Item -ItemType Directory -Path 'C:\vivo-patch' -ErrorAction Stop
Copy-Item -LiteralPath 'C:\Program Files (x86)\pcsuite\resources\app.asar' -Destination 'C:\vivo-patch\original-7.2.1.asar' -ErrorAction Stop
Get-FileHash -LiteralPath 'C:\vivo-patch\original-7.2.1.asar' -Algorithm SHA256
```

If the hash does not match one of the supported tested originals above, stop. An already-patched archive, a different release, or a vendor rebuild is not supported. Never rename a patched archive and treat it as an original.

## 2. Build and verify

From the cloned/extracted repository folder:

```powershell
node --max-old-space-size=4096 .\src\patch.cjs 'C:\vivo-patch\original-7.2.1.asar' 'C:\vivo-patch\english-7.2.1.asar'
if ($LASTEXITCODE -ne 0) { throw 'Build failed; do not install.' }
node .\tools\verify-archive.cjs 'C:\vivo-patch\english-7.2.1.asar'
if ($LASTEXITCODE -ne 0) { throw 'Verification failed; do not install.' }
```

For **7.2.1**, the output must be **523,303,072 bytes** with SHA-256:

```text
d7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327
```

Output files are created exclusively and existing files are never overwritten. Both the source hash and every packed file/4 MB integrity block are verified. Unpacked entries remain references to the installation's existing `app.asar.unpacked` folder.

## 3. Apply the archive

Exit the app and its tray icon, then run in **PowerShell as Administrator**:

```powershell
$resourceDir = 'C:\Program Files (x86)\pcsuite\resources'
$installedArchive = Join-Path $resourceDir 'app.asar'
$backupArchive = Join-Path $resourceDir ('app.asar.backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
$builtArchive = 'C:\vivo-patch\english-7.2.1.asar'
$expectedHash = 'd7c4423a8e994839cdc93b9bd3dc093d6c9749713c1a9ed65ec4cbbb7c863327'
if ((Get-FileHash -LiteralPath $builtArchive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $expectedHash) { throw 'Incorrect patch archive.' }
Copy-Item -LiteralPath $installedArchive -Destination $backupArchive -ErrorAction Stop
Copy-Item -LiteralPath $builtArchive -Destination $installedArchive -Force -ErrorAction Stop
if ((Get-FileHash -LiteralPath $installedArchive).Hash.ToLowerInvariant() -ne $expectedHash) { throw 'Installation verification failed; restore the backup.' }
Write-Output "Backup retained at: $backupArchive"
```

Keep all executables, DLLs, native addons, `app.asar.unpacked`, and user profile data in place.

## Rollback

Exit the app and tray process. In an administrator PowerShell window, restore your backup path:

```powershell
Copy-Item -LiteralPath 'C:\Program Files (x86)\pcsuite\resources\app.asar.backup-YOUR-TIMESTAMP' -Destination 'C:\Program Files (x86)\pcsuite\resources\app.asar' -Force -ErrorAction Stop
```

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Unsupported input archive | Compare the source hash against the table above; never patch `7.2.1` with a `7.0.6` archive or vice versa. |
| Output already exists | Choose a new output filename. |
| Access denied replacing the archive | Exit the app/tray and use Administrator PowerShell. |
| App does not start | Restore the backup, then check the output hash and that `app.asar.unpacked` matches the installed version. |
| In-app Check for Updates finds nothing | vivo's Windows `latest.yml` feed still serves `7.0.6` even on stock `7.2.1`; download updates manually from [pc.vivo.com](https://pc.vivo.com/). |
