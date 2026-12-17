# Shared Backend Identity Check

Compared the Web source against the supplied Android Worker source and `wrangler.toml`.

| Item | Result |
|---|---|
| Firebase project ID | Match: `gen-lang-client-0635818700` |
| Named Firestore database | Match: `ai-studio-android-arenafft-2da39c94-61ea-48fc-942c-dd554f8df30f` |
| Existing Worker name | Match: `arena-ff-tour-worker` |
| Worker URL | `https://arena-ff-tour-worker.fftournamentapk.workers.dev` |
| Web API route references | All 10 required route references found in the existing Worker source |

No new Firebase project, Firestore database, Cloudflare Worker, or Cloudinary account was added. The Android source and existing Worker source were used as references only; this Web conversion does not edit them.

This is a source-configuration comparison, not a live authenticated service test. Firebase Rules, Worker secrets, account permissions, and real transaction outcomes still need to be tested in the deployed environment.
