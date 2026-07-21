# AVX Daily Success Report — Project Notes

Saved snapshot of everything about this project, in case you need to pick it back up later, hand it to someone else, or just remember what's where.

## Live links

- **App (what you use daily):** https://avxsuccesstracker.netlify.app/
- **Netlify project dashboard:** https://app.netlify.com/projects/avxsuccesstracker/deploys
- **Supabase project dashboard:** https://supabase.com/dashboard/project/jkiekmnygqnrtnrvpkhu
- **Supabase org:** Avx (org id `yefnvqdnpvjonhircwqd`)

## What this is

A digitized version of a paper "Daily Task Sheet": each day you log whether all tasks were completed (Yes / No + excuse reason), with a calendar, monthly/quarterly/yearly completion percentages, streak tracking, and backup/restore. Runs as a single-page web app, installable to an iPhone home screen.

## Current setup (as of this snapshot)

- **Hosting:** Netlify, project name `avxsuccesstracker`. Deployed via manual zip upload ("Netlify Drop"), **not connected to a GitHub repo**. This means future changes need to be re-uploaded by hand — see "How to update the live site" below.
- **Database:** Supabase project "Daily Success Report" (ref `jkiekmnygqnrtnrvpkhu`), free/Nano tier, region `eu-central-1`. Table: `daily_entries`, one row per day per user, protected by row-level security so each signed-in user only ever sees their own rows (policy: `auth.uid() = user_id`).
- **API keys in use:** `config.js` contains the **publishable/anon key** (`sb_publishable_MoAaQUPb6H9xjMr5kHgz_A_9KLOPlXD`) — this key is safe to expose publicly by design, since RLS is what actually protects the data, not key secrecy.
  - There is also a **secret key** on the Supabase API Keys page (starts `sb_secret_...`). That one must never go in this app's files or anywhere client-side — it grants full unrestricted database access, bypassing RLS.
- **Auth:** Email/password sign-in is live and working, with email confirmation turned **off** (so sign-up is instant, no "check your email" step — a deliberate simplicity trade-off since this is a single-user personal app).
  - "Continue with Google" is present in the UI but **not wired up** — needs a Google Cloud OAuth client + enabling the Google provider in Supabase (Authentication → Sign In / Providers → Google). Documented in `app/README.md`.
- **Multi-device sync:** Works once you sign in with the same account on each device (phone + laptop both read/write the same Supabase table). Before sign-in, or if `config.js` is ever blanked out, the app silently falls back to local-only browser storage.

## How to update the live site

There's no CI/CD — updates are manual:
1. Edit files in the `app/` folder (or hand them to Claude to edit).
2. Zip the `app/` folder.
3. Go to https://app.netlify.com/projects/avxsuccesstracker/deploys and either drag the zip onto the page or use "browse files to upload." Netlify auto-detects the zip's single top-level folder and deploys its contents as the site root. Deploy takes a few seconds and goes live immediately (auto-publish is on).

## Known gaps / good next steps

- Google sign-in not configured yet (see above).
- No custom domain — still on the default `avxsuccesstracker.netlify.app`.
- No automated backups beyond the in-app manual "Download backup" button — worth doing periodically, especially before any risky change.
- No offline support (no service worker) — needs a live connection once cloud sync is on.
- No reminder/notification system if a day goes unlogged — could be added later, e.g. via a scheduled daily check.
- Editing a past entry overwrites it with no history/diff — fine for this use case, but worth knowing.
- Netlify site isn't linked to a git repo, so there's no version history of deploys beyond what Netlify keeps automatically.

## Files in this archive

- `app/` — full source (index.html, data.js, auth.js, config.js with live credentials, manifest.json + icons, sql/schema.sql)
- `app/README.md` — setup/deployment instructions (Supabase + Netlify + Google OAuth steps)
- `app/sql/schema.sql` — the exact SQL that created the `daily_entries` table and its security policy (already run — keep for reference or to recreate on a new project)
