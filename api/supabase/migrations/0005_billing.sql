alter table public.profiles
  add column stripe_subscription_id text;

-- Security fix: "profiles_update_own" (0001) only restricts which ROW a user
-- can update (their own), not which COLUMNS. Without a column-level grant,
-- any authenticated user could set their own plan_tier/is_admin/stripe_* via
-- the Supabase client directly, bypassing billing and admin checks entirely.
-- Only the backend (service-role key, which bypasses RLS/grants) should ever
-- write those columns; the frontend only ever needs to update its own
-- display fields.
revoke update on public.profiles from authenticated;
grant update (full_name, avatar_url) on public.profiles to authenticated;
