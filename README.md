# WebBoost AI

A SaaS dashboard for website performance analysis and web-dev utility tools.

- `web/` — React + Vite + TypeScript + Tailwind CSS + shadcn/ui frontend
- `api/` — Node.js + Express + TypeScript backend (Supabase Auth/Postgres/Storage)

This repo is being built in phases. **Phase 1 (done):** project scaffold, auth (email +
Google via Supabase), dashboard shell with sidebar/header, route guards, and a thin
Express API with JWT verification. Everything else in the product (analyzer pipeline,
standalone tools, billing, admin) is scaffolded as navigable "coming soon" pages and will
be built in later phases — see `full roadmap` below.

## Prerequisites

- Node.js 20.19+ or 22.12+ (this repo was built against Node 22.7, which works but prints
  a version warning from Vite — consider upgrading Node to silence it)
- A [Supabase](https://supabase.com) project (free tier is fine)
- A Google Cloud OAuth client, if you want Google sign-in (optional for email/password auth)

## Setup

1. **Create a Supabase project** at supabase.com, then grab your project URL, anon key,
   and service role key from *Project Settings → API*.

2. **Run the Phase 1 migration** — open the Supabase SQL editor and run the contents of
   `api/supabase/migrations/0001_profiles_and_trigger.sql` (or use the Supabase CLI:
   `supabase db push` from inside `api/`).

3. **Enable auth providers** — in Supabase, go to *Authentication → Providers* and enable
   Email, and Google if desired (you'll need a Google Cloud OAuth client ID/secret for
   that; the Supabase docs walk through the redirect URI to configure).

4. **Configure the backend:**
   ```bash
   cd api
   cp .env.example .env   # fill in SUPABASE_URL / SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY
   npm install
   npm run dev             # http://localhost:4000
   ```

5. **Configure the frontend:**
   ```bash
   cd web
   cp .env.example .env   # fill in VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
   npm install
   npm run dev             # http://localhost:5173
   ```

6. Visit the frontend, sign up with email/password (or Google), and you should land on
   the dashboard shell.

## Full roadmap

- **Phase 2** — Website Performance Analyzer (Google PageSpeed Insights + a custom
  security-header check + Anthropic Claude fix suggestions), report history & trends.
- **Phase 3** — Image Optimizer (Sharp), CSS/JS/HTML Minifier, JSON Formatter, QR
  Generator, Sitemap & Robots.txt Generator.
- **Phase 4** — Stripe billing (Checkout, Customer Portal, webhook-driven plan sync),
  live `PremiumLock` feature gating.
- **Phase 5** — Admin dashboard (users, subscriptions, reports, payments).
