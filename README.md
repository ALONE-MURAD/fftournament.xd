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
- Messages Inbox: All / Private / Groups filters, player search, private chat, Arena group chat, @mention suggestions and staff support
- Player progression, win milestones and public profile history

## Included staff portal

- Tournament creation and tournament roster/room management
- Registration, deposit and withdrawal review queues
- Result publication with approved/verified roster validation, team-winner checks and optional result proof
- Automatic idempotent prize payout after result publication, plus safe retry when payout is pending
- Withdrawal payout review with Transaction ID and optional Cloudinary proof upload
- Separate Player, Moderator and Super Admin portal views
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


## Quality checks

Run these checks from the repository root before deployment:

```sh
node --check app.js
node quality/verify-web.mjs
node quality/smoke-init.mjs
```

The parity checklist is in `quality/APK-WEB-PARITY-AUDIT.md`; the live client handover checklist is in `quality/CLIENT-RELEASE-CHECKLIST.md`. These static checks do not replace live Firebase/Worker testing with real player, moderator and Super Admin accounts.

## Browser-specific behavior

- The website uses the same Firebase project, named Firestore database and existing Cloudflare Worker as Android. It does not create a separate backend.
- Browser alerts can be enabled while the site is open. Firestore uses the browser SDK memory cache as a session-only fallback; persistent browser storage is intentionally not enabled because this app handles wallet and chat data. Android background FCM delivery is not automatically equivalent to browser background push; Firebase Web Messaging requires a Web Push certificate/VAPID key and service worker.
- The Web app tries the existing Worker first for staff payment actions. Super Admin has a narrowly scoped direct-Firestore fallback for known Worker route-unavailable responses; Moderator actions remain permission-checked by the Worker.
- Native Android services, unrestricted storage access and OS-level intents are not available to a normal browser; the Web app uses browser-compatible alternatives.
- Use HTTPS (Cloudflare Pages provides it) for Google sign-in, file uploads and browser notifications.
