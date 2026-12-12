-- OPTIONAL, run LATER: make the database itself insist on two-step login for the admin dashboard.
-- Only run this after (1) you set up two-step login in the dashboard and (2) signed in with a code at least once.
-- Before: is_admin() = listed in admin_users.   After: also requires a two-step (aal2) session.
create or replace function is_admin() returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from admin_users where user_id = auth.uid())
          and coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2' $$;

-- IF YOU GET LOCKED OUT (lost phone): open the Supabase SQL Editor (it uses its own admin access) and run:
-- create or replace function is_admin() returns boolean language sql security definer stable set search_path = public as
-- $$ select exists (select 1 from admin_users where user_id = auth.uid()) $$;
-- then sign in, remove the old factor under Authentication > Users, and set up a new one.
