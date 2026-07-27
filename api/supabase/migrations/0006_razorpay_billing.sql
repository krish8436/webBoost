-- Switched from Stripe to Razorpay for billing (Stripe requires an India
-- invite that isn't available yet). The stripe_customer_id/stripe_subscription_id
-- columns from earlier migrations are left in place, unused, in case Stripe
-- billing is revisited later.
alter table public.profiles
  add column razorpay_subscription_id text;
