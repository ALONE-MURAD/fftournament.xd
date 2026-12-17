# Client Release Checklist

Complete these checks against the deployed Cloudflare Pages site using real test accounts before handing the project to a client.

## Accounts and access

- [ ] Google sign-in works for a returning Android APK account and a newly created account.
- [ ] The current legal policy appears when required; the agreement checkbox remains disabled until the policy is scrolled to the end.
- [ ] A suspended/banned account cannot use player features; the Super Admin can still access staff controls.
- [ ] Player, Moderator and Super Admin portals open only for authorized accounts.
- [ ] Each Moderator permission is tested separately; a Moderator cannot use a permission they were not granted.

## Player workflows

- [ ] Published tournaments load; unpublished tournaments remain hidden from normal players.
- [ ] Tournament details, public roster, entry fee, prize pool, start time and rules match the APK.
- [ ] A test player can register; duplicate registration, full slots and invalid team sizes are rejected.
- [ ] Registration status/payment status updates after staff review.
- [ ] Room ID/password remain hidden until the approved, payment-verified registration reaches room-release time.
- [ ] Published result, winner profile, result proof and match history are visible.
- [ ] Wallet deposit, duplicate transaction ID protection, withdrawal reservation and ledger history work.
- [ ] Player profile edit, avatar upload, progression, VIP level and win milestones match the APK.
- [ ] Private chat, group chat, mentions, support chat and image uploads work between two separate accounts.
- [ ] Mark-all-read clears the complete notification inbox.

## Staff workflows

- [ ] Moderator can load/review pending deposits only with `VERIFY_DEPOSIT`.
- [ ] Moderator can approve/reject entries and manage room details only with the relevant permission.
- [ ] Moderator can publish results only with `MANAGE_RESULTS`.
- [ ] Prize payout is completed or safely retryable through the existing Worker.
- [ ] Withdrawal payout requires a transaction ID; proof upload and review notes are stored.
- [ ] Super Admin can search users by name/email/Free Fire UID/Firebase UID, update status, assign moderators and adjust wallets.
- [ ] App settings, banners, announcements, broadcasts and audit logs update correctly.
- [ ] Maintenance mode blocks players and moderators but leaves Super Admin access.

## Production and delivery

- [ ] Confirm the APK download URL returns the actual `.apk` file, not an HTML page or 404.
- [ ] Confirm the existing Firebase project and named Firestore database are selected in the deployed Web build.
- [ ] Confirm the existing Cloudflare Worker is live and its secrets are configured; do not create a second Worker.
- [ ] Confirm Cloudinary uploads work for profile, deposit, tournament/banner, result, payout and chat images.
- [ ] Test on Android Chrome at phone width, a tablet width and desktop width.
- [ ] Test browser Back/Forward, modal close, refresh and sign-out.
- [ ] Verify browser notifications with permission granted; background Web Push remains a separate configuration item.
- [ ] Review browser console and Cloudflare Pages deployment logs for errors.

Use test accounts and a controlled test tournament for wallet and prize-payout tests. Do not test real-money payment or payout paths with production funds until the complete flow has been verified and approved.
