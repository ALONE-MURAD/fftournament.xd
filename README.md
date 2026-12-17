# ARENA FF TOUR BD — Web App

Static Cloudflare Pages frontend for the existing ARENA FF TOUR Firebase project. This project is separate from the Android source repository.

## Architecture

- Firebase Authentication: Google sign-in, same Firebase UID as Android.
- Cloud Firestore: existing ARENA FF TOUR collections and security rules.
- Cloudflare Worker: `https://arena-ff-tour-worker.fftournamentapk.workers.dev` for tournament joins, withdrawal requests, Cloudinary signing, moderator queues and staff reviews.
- APK download popup: retained and shown on every fresh page visit; points to the existing Android GitHub Release.
- No Firebase service-account JSON, Cloudinary API secret, or Worker secret is shipped to the browser.

## Cloudflare Pages settings

Connect repository `ALONE-MURAD/fftournament.xd` to Cloudflare Pages:

- Production branch: `main`
- Framework preset: `None`
- Build command: leave blank
- Build output directory: `/` (repository root)
- Root directory: `/`

The site is plain static HTML/CSS/ES modules; no npm build step is required.

## Firebase Authorized Domain

After Cloudflare assigns the free `*.pages.dev` URL:

1. Open Firebase Console → Authentication → Settings → Authorized domains.
2. Add the exact Pages hostname (for example, `your-project.pages.dev`; do not include `https://` or a path).
3. Keep Google as the enabled sign-in provider.

The Firebase web API key in `app.js` is a public client identifier. Do not add private credentials to this repository.

## Current implemented workflows

- Google authentication and current policy acceptance (`2026-12-04-v1`).
- Shared user profile and player statistics.
- Published tournament discovery and Worker-backed registration.
- Wallet balance and ledger; signed Cloudinary proof upload and duplicate-transaction-protected manual deposit submission.
- Worker-backed withdrawal submission.
- Match history, notifications and mark-all-read.
- Private player messaging, community group chat and Arena support thread.
- Moderator/Super Admin tournament creation, queue retrieval and Worker-backed deposit, withdrawal, registration reviews and published-prize payout.
- Always-on-per-visit Android APK download popup.

## Important verification notes

- The Worker source in the supplied Android source archive does not implement `/api/player/public-statistics`, although the Android `WorkerApiClient` calls it. This web frontend does not depend on that missing route.
- Result publishing / winner selection is intentionally not implemented in this first web build; the existing Android result flow is sensitive and the supplied Worker has no result-publish route. Prize payout is available only for tournaments whose results are already published by the trusted existing flow.
- The live Worker health endpoint and live Firebase/Cloudflare Pages deployment have not been verified from this source package. After deployment, check `https://arena-ff-tour-worker.fftournamentapk.workers.dev/health` and test sign-in, profile, deposit, join, wallet and chat using a normal player account and the authorized staff account.
- Firestore composite indexes may be requested by Firebase for some filtered/sorted views. If Firebase returns an index-creation link, create only the index it specifies.
- This source does not modify `ALONE-MURAD/xd-arena-tour` or its Android build.
