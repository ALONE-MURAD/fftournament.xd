# ARENA FF TOUR BD — Web App

This folder contains the static Web App frontend for `ALONE-MURAD/fftournament.xd`. It is a browser implementation aligned to the Android source in `ALONE-MURAD/xd-arena-tour`; it does not modify or replace the Android project.

## Shared backend

- Firebase project: `gen-lang-client-0635818700`
- Firebase Auth: Google sign-in
- Firestore database: `ai-studio-android-arenafft-2da39c94-61ea-48fc-942c-dd554f8df30f`
- Existing Cloudflare Worker: `https://arena-ff-tour-worker.fftournamentapk.workers.dev`
- Android source logo: `assets/arena-logo.png` (copied from `app/src/main/res/drawable/arena_app_logo.png`)

The Web App uses the same Firebase Auth UID and named Firestore database as Android. Payment review, tournament joining, withdrawals, wallet adjustments, and prize payouts continue to use the existing Cloudflare Worker. Worker secrets are not stored in this frontend.

## Included player screens

- Native-aligned Google sign-in screen and legal acceptance
- Arena home, banners, notices and featured tournaments
- Tournament directory, details, roster, team selection and room credential release
- Player profile, profile editing and public player profile
- Wallet: deposit, withdrawal and transaction ledger
- Public match history and personal tournament history
- Notifications and mark-all-read
- Messages Inbox: player search, private chat, Arena group chat and staff support

## Included staff portal

- Tournament creation and tournament roster/room management
- Registration, deposit and withdrawal review queues
- Result publication with verified roster validation and optional result proof
- Prize payout through the existing Worker endpoint
- Super Admin player status, wallet adjustment, moderator permissions, app settings, banners and announcements
- Staff support inbox and audit history

## Deploy on Cloudflare Pages

No build step or package installation is required. Set the Cloudflare Pages build command to empty and the output directory to `/` (repository root). Push the contents of this folder to the `main` branch of `ALONE-MURAD/fftournament.xd`; the existing Pages integration will deploy the static files.

For a local preview, serve this directory with any static HTTP server. Do not open `index.html` as a `file://` URL because Firebase modules require an HTTP(S) origin.

## Firebase setup checks

1. Keep Google as an enabled Firebase Authentication provider.
2. Add the Cloudflare Pages hostname and any production custom domain to Firebase Authentication → Settings → Authorized domains.
3. Keep the Android and Web App pointed at the named Firestore database listed above.
4. Keep the existing Firestore rules and Cloudflare Worker deployment in place. This frontend change does not require a Firestore rules deployment by itself.

## Files

- `index.html` — app shell, login, navigation, modals
- `styles.css` — responsive app UI
- `app.js` — Firebase integration, player workflows and staff workflows
- `assets/arena-logo.png` — original Android app logo
- `assets/esports-hero.jpg` — fallback hero artwork

The Firebase web API key in `app.js` is a public client configuration value. Do not place service-account credentials, Cloudinary secrets, Worker secrets or private keys in this repository.


## Android APK download popup

The entry popup is shown on a fresh visit after the page loads. Its Download APK action and footer APK action open the user-supplied official page:

`https://alone-murad.github.io/fftournament.xd/`

Note: this URL is a GitHub Pages web-page URL, not a direct `.apk` file URL. It will open that page; for an immediate file download, replace it with the direct APK release asset URL once the final release asset is confirmed.

## Source and backend preservation

- This web package is based on the existing `fftournament.xd` repository; it is not a new standalone backend or replacement service.
- The Android repository is used only as the feature and data-model reference. No Android source files are included in this web package and no Android project file is modified.
- Firebase Auth and Firestore use the existing Firebase project and named Firestore database configured in `app.js`.
- Privileged operations continue to call the existing Cloudflare Worker. Worker secrets must remain in Cloudflare Worker secrets and must not be copied into the website.
- Cloudinary uploads use the existing Worker signing endpoint; Cloudinary API secrets are not exposed in the browser.
