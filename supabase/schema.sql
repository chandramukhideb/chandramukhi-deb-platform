-- CHANDRAMUKHI DEB — Supabase schema v1.5
-- v1.1: visitors never write to the database directly. Contact, newsletter and diya go through the
-- Cloudflare Worker (rate limits, spam checks). Only the Worker's service key may call those doors.
-- Run in a NEW, dedicated Supabase project (never reuse another business's project).
-- Principle: private by default. Visitors can only do what a policy below allows.

-- 0. Admin roles -------------------------------------------------------------
create table admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','editor','moderator')),
  created_at timestamptz not null default now()
);
alter table admin_users enable row level security;
revoke all on admin_users from anon, authenticated;

create function is_admin() returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from admin_users where user_id = auth.uid()) $$;

create function is_owner() returns boolean
language sql security definer stable set search_path = public as
$$ select exists (select 1 from admin_users where user_id = auth.uid() and role = 'owner') $$;

create policy admin_read_self on admin_users for select using (user_id = auth.uid());
grant select on admin_users to authenticated;

-- 1. Contact and collaboration enquiries ------------------------------------
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null default 'general' check (kind in ('general','collaboration','media')),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  message text not null check (char_length(message) between 5 and 4000),
  consent boolean not null check (consent = true),
  status text not null default 'new' check (status in ('new','read','replied','archived')),
  deleted_at timestamptz
);
alter table contact_messages enable row level security;
revoke all on contact_messages from anon, authenticated;
grant select, update, delete on contact_messages to authenticated;
-- (no anon insert policy: the Worker writes with the service role)
create policy contact_admin on contact_messages for all to authenticated using (is_admin()) with check (is_admin());

-- 2. Newsletter (double opt-in is completed by the Cloudflare Worker) --------
create table newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(email) <= 200),
  language text not null default 'bn' check (language in ('bn','hi','en')),
  status text not null default 'pending' check (status in ('pending','confirmed','unsubscribed')),
  consent_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz
);
create unique index newsletter_email_uq on newsletter_subscribers (lower(email));
alter table newsletter_subscribers enable row level security;
revoke all on newsletter_subscribers from anon, authenticated;
grant select, update, delete on newsletter_subscribers to authenticated;
create policy newsletter_admin on newsletter_subscribers for all to authenticated using (is_admin()) with check (is_admin());

-- Visitors subscribe through this function only; it never reveals whether an email already exists.
create function subscribe_newsletter(p_email text, p_language text default 'bn') returns void
language plpgsql security definer set search_path = public as $$
begin
  insert into newsletter_subscribers (email, language)
  values (trim(p_email), coalesce(nullif(p_language,''),'bn'))
  on conflict (lower(email)) do update
    set status = 'pending', consent_at = now(), language = excluded.language, unsubscribed_at = null
    where newsletter_subscribers.status = 'unsubscribed';  -- confirmed/pending rows are left untouched
end $$;
revoke all on function subscribe_newsletter(text,text) from public, anon, authenticated;
grant execute on function subscribe_newsletter(text,text) to service_role;

-- 3. Creator-support campaigns and records ----------------------------------
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title jsonb not null,            -- {"bn":"...","hi":"...","en":"..."}
  description jsonb not null default '{}',
  goal_inr numeric(12,2) check (goal_inr is null or goal_inr > 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table campaigns enable row level security;
revoke all on campaigns from anon, authenticated;
grant select on campaigns to anon;
grant insert, update, delete, select on campaigns to authenticated;
create policy campaigns_public on campaigns for select to anon using (is_published);
create policy campaigns_admin on campaigns for all to authenticated using (is_admin()) with check (is_admin());

-- Support records are written ONLY by the server (Worker with the service role) after verification.
create table support_records (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  campaign_id uuid references campaigns(id) on delete set null,
  amount_inr numeric(12,2) not null check (amount_inr > 0),
  provider text not null check (provider in ('upi_manual','razorpay')),
  provider_payment_id text unique,            -- prevents duplicate records
  status text not null default 'self_reported'
    check (status in ('self_reported','verified','failed','refunded')),
  recurring boolean not null default false,
  supporter_name text check (char_length(supporter_name) <= 80),
  supporter_email text check (char_length(supporter_email) <= 200),
  message text check (char_length(message) <= 500),
  show_publicly boolean not null default false,   -- supporter chose public recognition
  verified_at timestamptz
);
alter table support_records enable row level security;
revoke all on support_records from anon, authenticated;
grant select, update on support_records to authenticated;
create policy support_admin on support_records for all to authenticated using (is_admin()) with check (is_admin());

-- Public wall: only verified, opted-in entries, and only name + message.
create view public_supporters with (security_invoker = false) as
  select coalesce(nullif(supporter_name,''),'Anonymous') as display_name, message, created_at
  from support_records where status = 'verified' and show_publicly;
revoke all on public_supporters from anon, authenticated;
grant select on public_supporters to anon;

-- 4. Site settings, social links, gallery ------------------------------------
create table site_settings (
  key text primary key,
  value jsonb not null,
  is_public boolean not null default false,
  updated_at timestamptz not null default now()
);
create table social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null, url text not null check (url ~ '^https://'),
  sort_order int not null default 0, is_visible boolean not null default true
);
create table gallery_items (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  title jsonb not null default '{}', alt_text jsonb not null default '{}',
  image_url text not null check (image_url ~ '^https://'),
  ai_label text not null default '' check (ai_label in ('','enhanced','generated')),  -- shown as a label on the gallery
  sort_order int not null default 0, is_published boolean not null default false,
  created_at timestamptz not null default now()
);
alter table site_settings enable row level security;
alter table social_links enable row level security;
alter table gallery_items enable row level security;
revoke all on site_settings, social_links, gallery_items from anon, authenticated;
grant select on site_settings, social_links, gallery_items to anon;
grant select, insert, update, delete on site_settings, social_links, gallery_items to authenticated;
create policy settings_public on site_settings for select to anon using (is_public);
create policy social_public on social_links for select to anon using (is_visible);
create policy gallery_public on gallery_items for select to anon using (is_published);
create policy settings_admin on site_settings for all to authenticated using (is_admin()) with check (is_admin());
create policy social_admin on social_links for all to authenticated using (is_admin()) with check (is_admin());
create policy gallery_admin on gallery_items for all to authenticated using (is_admin()) with check (is_admin());

-- 5. Community: moderated comments and saved favourites ---------------------
create table comments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  post_url text not null check (post_url ~ '^https://' and char_length(post_url) <= 500),
  user_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  body text not null check (char_length(body) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending','approved','rejected'))
);
alter table comments enable row level security;
revoke all on comments from anon, authenticated;
grant select on comments to anon;
grant select, insert, update, delete on comments to authenticated;
create policy comments_read_approved on comments for select to anon, authenticated using (status = 'approved');
create policy comments_read_own on comments for select to authenticated using (user_id = auth.uid());
create policy comments_insert_own on comments for insert to authenticated with check (user_id = auth.uid() and status = 'pending');
create policy comments_delete_own on comments for delete to authenticated using (user_id = auth.uid());
create policy comments_admin on comments for all to authenticated using (is_admin()) with check (is_admin());

create table favourites (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_key text not null check (char_length(item_key) <= 200),
  created_at timestamptz not null default now(),
  primary key (user_id, item_key)
);
alter table favourites enable row level security;
revoke all on favourites from anon, authenticated;
grant select, insert, delete on favourites to authenticated;
create policy fav_own on favourites for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 6. Community diya wall -----------------------------------------------------
create table diya_lights (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  intention text check (char_length(intention) <= 140),
  is_public boolean not null default false
);
alter table diya_lights enable row level security;
revoke all on diya_lights from anon, authenticated;
grant select, delete on diya_lights to authenticated;
create policy diya_admin on diya_lights for all to authenticated using (is_admin()) with check (is_admin());

create function light_diya(p_intention text default null, p_public boolean default false) returns void
language sql security definer set search_path = public as
$$ insert into diya_lights (intention, is_public) values (left(nullif(trim(p_intention),''),140), p_public) $$;
create function diya_count() returns bigint
language sql security definer stable set search_path = public as $$ select count(*) from diya_lights $$;
revoke all on function light_diya(text,boolean), diya_count() from public, anon, authenticated;
grant execute on function light_diya(text,boolean), diya_count() to service_role;

-- 7. Series videos: attach a YouTube video to a series episode (managed in the admin dashboard) -----
-- series: sc = Sacred Conversations, mv = Ten Mahavidyas, nd = Navadurga. n = episode number in that list.
create table series_videos (
  series text not null check (series in ('sc','mv','nd')),
  n int not null check (n between 1 and 99),
  youtube_id text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  created_at timestamptz not null default now(),
  primary key (series, n)
);
alter table series_videos enable row level security;
revoke all on series_videos from anon, authenticated;
grant select, insert, update, delete on series_videos to authenticated;
create policy series_videos_admin on series_videos for all to authenticated using (is_admin()) with check (is_admin());

-- 8. Commercial module (separate from voluntary creator support in support_records) ------------
create table services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  grp text not null default 'studio' check (grp in ('studio','creative')),   -- studio = Chandramukhi Digital Studio
  title jsonb not null,                       -- {"bn":"","hi":"","en":""}
  summary jsonb not null default '{}',
  deliverables jsonb not null default '{}',   -- {"en":["item","item"]}
  price_from_inr numeric(12,2) check (price_from_inr is null or price_from_inr >= 0),  -- null = price on request
  turnaround_days int check (turnaround_days is null or turnaround_days between 1 and 365),
  revision_policy jsonb not null default '{}',
  payment_link text check (payment_link is null or payment_link ~ '^https://'),        -- optional advance-payment page
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{2,60}$'),
  kind text not null default 'other' check (kind in ('journal','planner','tracker','ebook','guide','art','template','audio','other')),
  title jsonb not null,
  summary jsonb not null default '{}',
  price_inr numeric(12,2) not null default 0 check (price_inr >= 0),
  payment_link text check (payment_link is null or payment_link ~ '^https://'),
  file_note text,                              -- private note: where the file is kept (never shown publicly)
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create table orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique default ('CD-' || upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6))),
  item_type text not null check (item_type in ('service','product')),
  item_title text not null check (char_length(item_title) <= 200),
  customer_name text check (char_length(customer_name) <= 120),
  customer_email text not null check (customer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and char_length(customer_email) <= 200),
  amount_inr numeric(12,2) check (amount_inr is null or amount_inr >= 0),
  status text not null default 'enquiry' check (status in ('enquiry','awaiting_payment','paid','in_progress','delivered','cancelled','refunded')),
  payment_provider text, payment_ref text,
  notes text check (char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table services enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
revoke all on services, products, orders from anon, authenticated;
grant select, insert, update, delete on services, products, orders to authenticated;
create policy services_admin on services for all to authenticated using (is_admin()) with check (is_admin());
create policy products_admin on products for all to authenticated using (is_admin()) with check (is_admin());
create policy orders_admin on orders for all to authenticated using (is_admin()) with check (is_admin());
-- Visitors never read these tables directly: the site API serves active services/products and a single order's status (code + email).
