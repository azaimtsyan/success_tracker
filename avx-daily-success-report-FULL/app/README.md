# AVX Daily Success Report

Digitized version of your paper "Daily Task Sheet." Everything lives on one dashboard page: quick stats, entry form, calendar, quarterly (Q1–Q4) and yearly breakdown, and history — no tabs, all scrollable, sized for phones including iPhone-class widths.

## Try it right now (no setup)

Double-click `index.html`. It runs in local-only mode: no sign-in required, data stays in this browser via local storage. Good for trying it out; for daily logging across years and devices, do the steps below.

## 1. Create a Supabase project (free) — data + sign-in

1. Go to supabase.com → New project.
2. Open the SQL Editor and run `sql/schema.sql`. This creates the `daily_entries` table with row-level security, so each signed-in user only ever sees their own rows.
   - If you previously ran the old schema (no `user_id` column), run `drop table if exists daily_entries;` first, then the new script.
3. Project Settings → API → copy the **Project URL** and **anon public key** into `config.js`:
   ```js
   window.SUPABASE_URL = 'https://xxxx.supabase.co';
   window.SUPABASE_ANON_KEY = 'eyJ...';
   ```
4. Reload the page. You'll now see a sign-in screen (email/password works immediately with no further setup).

## 2. Turn on "Continue with Google" (optional but requested)

1. In Google Cloud Console: create an OAuth 2.0 Client ID (type: Web application).
   - Authorized redirect URI: `https://<your-project-ref>.supabase.co/auth/v1/callback`
2. In Supabase: Authentication → Providers → Google → paste the Client ID and Client Secret → Save.
3. In Supabase: Authentication → URL Configuration → set **Site URL** to your live Netlify URL (do this after step 3 below), and add it to **Redirect URLs** too.
4. Reload the app — the "Continue with Google" button will now work.

Until you do this, the email/password sign-in and "create account" flow works fine on its own.

## 3. Put it on the internet (Netlify, free)

**Fastest — drag and drop:**
1. Go to https://app.netlify.com/drop
2. Drag this whole `app` folder onto the page. You get a live URL immediately.
3. Create a free Netlify account when prompted so the site doesn't expire, and set a custom subdomain if you like.
4. Copy that URL back into Supabase's Site URL / Redirect URLs (step 2.3 above) if you're using Google sign-in.

**Alternative — GitHub + Netlify (auto-redeploys on every change):**
1. Push this folder to a new GitHub repo.
2. In Netlify: Add new site → Import from GitHub → pick the repo. Build command: none. Publish directory: `/`.

## 4. Add it to your iPhone home screen

Open the live URL in Safari → Share → Add to Home Screen. Opens full-screen like a native app.

## What changed in this version

- Success percentage is always shown (e.g. "62% success"), even on days that break the streak — instead of just a pass/fail badge.
- Everything is on one dashboard: quick stats, entry form, calendar, and quarterly/yearly view are all visible on the same page (no tabs).
- Added Q1–Q4 quarterly breakdown alongside the 12-month yearly grid.
- Added a "Today" button to jump the calendar straight back to the current month, and a "This year" button for the stats section.
- Added Google sign-in and email/password sign-up, gated behind Supabase Auth, with per-user row-level security so your data is private to your account.
- Fixed a date-math bug where quarterly day totals could be off by a fraction of a day around daylight-saving transitions.

## Files

- `index.html` — the dashboard
- `data.js` — storage layer (Supabase when signed in, else local storage)
- `auth.js` — Supabase Auth wrapper (Google + email/password)
- `config.js` — your Supabase credentials go here
- `manifest.json`, `icons/` — home-screen app icon support
- `sql/schema.sql` — run once in Supabase (creates table + per-user security policies)

## Backups

Even with cloud storage on, use **Export JSON** occasionally (top of the entry card) to keep an offline copy.
