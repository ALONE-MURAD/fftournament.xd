# ARENA FF TOUR — Android/Web Feature Parity Audit

Audit inputs: `xd-arena-tour-main` Android source and `fftournament.xd-main` Web source supplied for this task.

## Important delivery rule
This document records source-level presence only. A screen or handler being present does **not** prove that its Firebase rules, Worker authorization, live database writes, or end-to-end behavior work. Do not market this project as certified 100% parity until the outstanding checks below pass.

## Screen and feature mapping

| Android area | Android source | Existing Web implementation | Source-level status | Runtime verification still required |
|---|---|---|---|---|
| Google authentication / policy | `ui/auth/AuthScreen.kt`, `ui/legal/LegalAgreementScreen.kt` | Google popup/redirect sign-in, same policy version and full policy text, scroll-to-end agreement gate, Firebase Auth listener | Present | Existing Android account sign-in and authorized-domain setup |
| Player home / tournaments | `ui/player/PlayerHomeScreen.kt` | Arena overview, tournament listing/detail, filters, join modal | Present, UI parity not certified | All game modes, slot capacity, team assignment, schedule/timezone, join idempotency |
| Player profile / identity | `ui/player/ProfileScreen.kt`, `ui/components/PlayerIdentityComponents.kt`, `ui/components/TournamentPlayerProfileDialog.kt` | Profile editor, AFT player ID, public profile, canonical progression, win milestones and staff portal selector | Present, visual differences possible | Profile photo upload, synchronized public fields, progression consistency |
| Wallet / deposit / withdrawal / ledger | `ui/player/WalletScreen.kt`, `data/repository/WalletRepository.kt` | Full history, decimal amounts, Cloudinary deposit proof, duplicate transaction lock, withdrawal reservation, payout proof and Worker-first Super Admin fallback | Present at source level | Live balance reservation, duplicate transaction race, direct fallback Firestore Rules and ledger atomicity |
| Match and tournament history | `ui/player/HistoryAndAlertsScreen.kt` | Match history and tournament registrations | Present | UID-only identity, duplicate result handling, empty/error/offline states |
| Notifications / alerts | `ui/player/HistoryAndAlertsScreen.kt`, `service/ArenaMessagingService.kt` | Notifications, announcements, full-inbox mark-all-read, browser notification permission and foreground alerts | Partial parity | Android background FCM is not replicated; browser background push still requires Firebase Web Messaging/VAPID configuration |
| Messages inbox / private chat | `ui/support/MessagesInboxScreen.kt` | All/Private/Groups filters, player search and retry, deterministic private threads, full message history and image upload | Present | Firestore rules and two-account send/receive test |
| Community chat | `ui/support/CommunityGroupChatScreen.kt` | Full history, live listener, text/image messages, @mention suggestions, mention resolution and notifications, profile/direct-message actions | Present | Firestore rules, two-account mentions and notification test |
| Staff support | `ui/support/SupportChatScreen.kt` | Player support thread and staff support inbox/reply | Present | Player/staff authorization and two-account message flow |
| Moderator portal | `ui/moderator/ModeratorDashboardScreen.kt` | Separate Moderator portal view, permission-aware queues, room management, result publication, withdrawal payouts, prize payout retry, audit and support | Present at source level | Every permission combination; Worker-side enforcement; live queue and payout actions |
| Super Admin overview | `ui/admin/AdminDashboardScreen.kt` | Staff overview | Present; financial summary and recent transactions now read the same Firestore collections as Android |
| Tournament and banner administration | `ui/admin/AdminTournamentsAndBanners.kt` | Create/manage tournament, roster, room credentials, results, banner CRUD | Present at source level; staff now retains unpublished tournaments in its own list | Full field mapping, upload, edit/delete, room release timing, results proof, team winner validation |
| Payments administration | `ui/admin/AdminDashboardScreen.kt` | Deposit/withdrawal queues, payout TrxID/proof, Worker-first review and Super Admin direct fallback for known missing/unavailable Worker routes | Present at source level | Approve/reject, payout transaction/proof, wallet/ledger atomicity, audit log and fallback rules |
| Player and moderator management | `ui/admin/AdminUsersAndSettings.kt` | Search users, account status, wallet adjustment, moderator permissions | Present at source level | All permission combinations, audit integrity, inactive/blocked account behavior |
| Settings, announcements, broadcasts | `ui/admin/AdminUsersAndSettings.kt` | App settings, payment limits, maintenance, banners, announcements, notifications | Present at source level | Validate every setting against Android consumers and Worker behavior |
| Cloudinary image uploads | `ui/components/EsportsComponents.kt`, `data/remote/WorkerApiClient.kt` | Signed upload via `/api/cloudinary/sign` | Present | Live signed upload, file size/type limits, folder policy, secret isolation |

## Shared backend identity

The Web source and Android source must continue using the same Firebase project and named Firestore database. Source comparison confirms the Web Firebase `projectId` matches the existing Worker `FIREBASE_PROJECT_ID`, the Web named Firestore database matches `wrangler.toml` and Android `firebase_applet_config.xml`, and the configured Worker URL matches the existing Worker name. The Android project README and `.firebaserc` also identify the same Firebase project. Do not create a second Firebase project, Firestore database, Worker, or Cloudinary account for parity work.

## Known Web-vs-Android platform differences

- Android FCM delivery and browser notifications are different platform capabilities. This Web build enables foreground browser alerts and session-only Firestore memory cache, but background Web Push is not yet configured. Firebase Web Messaging needs a Web Push certificate/VAPID key and a service worker.
- Android background services, OS-level intents, and native permission prompts do not run in a normal browser. Implement a browser-compatible flow only where the product requirement supports it.
- Browser file access is user-mediated (file picker/share/download); it is not unrestricted Android storage access.
- Browser IndexedDB persistence is best-effort and may be unavailable in private browsing or unsupported browsers. Background operation, notification delivery, and upload reliability depend on browser/device settings and network availability.
- The Web Firestore cache is memory-only and clears when the page session ends; persistent browser storage is intentionally not enabled for wallet/chat privacy.
- The supplied Worker source allowlist accepts `support_chat` but does not list the Android UI folder names `private_message` and `community_chat`. The Web build uses the already-allowed `support_chat` folder for private/community image uploads so those Web actions can work without editing the Worker or Android source. The Android folder mismatch is left untouched by this Web-only conversion.

## Release-blocking verification

1. Run Web source static checks and browser console checks.
2. Test login with an existing Android account; confirm identical Firebase UID.
3. Test one complete player lifecycle: profile update → tournament join → deposit → staff approval → room release → match result → history/progression → prize payout → withdrawal.
4. Test private chat, community chat, support chat, and notifications with two separate accounts.
5. Test moderator accounts with each permission granted and denied; verify the Worker independently rejects unauthorized actions.
6. Test Super Admin tournament CRUD, banners, settings, user status, wallet adjustment, broadcasts, and audit history.
7. Run Firestore Rules Emulator tests and Worker tests; inspect logs for denied reads/writes and unhandled errors.
8. Test responsive layouts on Android Chrome and desktop browsers, including keyboard, file picker, back navigation, refresh, and offline/reconnect behavior.
9. Confirm APK download URL returns the actual APK binary and correct content type, not an HTML landing page.
10. Only after all checks pass, freeze the ZIP and publish the audit with pass/fail evidence.

## Static checks run

- `node --check app.js` — passed.
- `node quality/verify-web.mjs` — passed (required shell IDs, routes, workflows and Worker endpoint references).
- `node quality/smoke-init.mjs` — passed (top-level initialization with mocked browser/Firebase globals).
- `app.js` top-level initialization smoke test with mocked browser/Firebase globals — passed.
- HTML parse, duplicate-ID scan, CSS brace balance and local asset reference scan — passed.
- Firebase project ID, named Firestore database ID and Worker name comparison against the supplied Worker configuration — matched.
- Player progression and VIP progress-bar formulas compared against Android logic for 0–59,999 verified wins — passed.

These are static/source-level checks, not live account or production transaction tests.

## Current audit conclusion
The Web source now covers the main player, staff, moderator, and Super Admin workflows at source level, including several parity gaps found during this conversion pass. It is **not yet proven equivalent** to the Android app. Browser background push, exact visual comparison on-device, live Firebase/Worker authorization, financial/tournament end-to-end tests, and APK download verification remain release gates. No 100% completion claim is made by this audit.
