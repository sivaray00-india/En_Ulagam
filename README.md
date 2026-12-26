# En Ulagam: GitHub copy

This is the version of En Ulagam that runs on its own website (GitHub Pages) and installs on your phone like an app.

## What is different from the Claude version

| | Claude version | This GitHub copy |
|---|---|---|
| Where your data is saved | Your Claude account (same on phone and computer) | **Only on this phone / this browser** |
| Bill scan | Claude reads the bill (very accurate) | The phone reads the bill itself (works best on printed English bills; check and fix before saving) |
| Order photos, "my own picture" logo | Yes | No |
| Works without internet | No | Yes (after the first open) |
| Needs a login | Claude account | No login |

**Important:** clearing the browser data, uninstalling the browser, or changing phones **deletes your data** in this copy. Tap **💾 Backup** on Home once a week and keep the file safe (WhatsApp it to yourself or save it in Google Drive).

## Put it on GitHub (one time, about 10 minutes)

1. Go to **github.com** and create a free account (or sign in).
2. Tap **+** (top right) → **New repository**.
   - Repository name: `en-ulagam`
   - Choose **Public** (free GitHub Pages needs a public repository).
   - Tap **Create repository**.
3. On the new page, tap **uploading an existing file**.
4. Drag in **all the files from this folder**:
   `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `logo-vel.png`, `logo-murugan.png` (and this README if you like).
   Then tap **Commit changes**.
5. Go to **Settings** → **Pages** (left side).
   - Under **Branch**, choose **main** and **/ (root)**, then **Save**.
6. Wait 1–2 minutes. Your app address will be:
   `https://YOUR-GITHUB-NAME.github.io/en-ulagam/`

## Install on your phone

1. Open that address in **Chrome** on your phone.
2. Tap **⋮** (top right) → **Install app** (or **Add to Home screen**).
3. En Ulagam now has its own icon and opens full screen, like a normal app.

## Move your data from the Claude version

1. In the **Claude version**, tap **💾 Backup** on Home → **Download backup file**.
2. In the **GitHub copy**, tap **💾 Backup** → **Restore from a backup file** → choose that file → **Yes, restore now**.

Order photos and an uploaded logo picture do not move across (they live in your Claude account).

## Good to know

- A public repository means anyone can see the **app's code and the two logo pictures**, but **not your entries**. Your entries stay only on your phone.
- If the logo pictures were downloaded from the internet, they may belong to someone else. To be safe on a public site, you can delete `logo-vel.png` and `logo-murugan.png` from the repository and choose one of the drawn logos in the app (🎨 Theme, logo & PIN).
- To update the app later: upload the new `index.html` over the old one, and in `sw.js` change `en-ulagam-v1` to `en-ulagam-v2` so phones pick up the new version.
