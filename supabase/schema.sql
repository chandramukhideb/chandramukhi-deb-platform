-- ============================================================================
-- CHANDRAMUKHI DEB — OFFICIAL DIGITAL PLATFORM
-- SUPABASE POSTGRESQL SCHEMA + STRICT ROW LEVEL SECURITY (RLS)
-- Covers all 11 requested tables, audit timestamps, consent tracking & exports
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. ADMINISTRATOR ACCOUNTS (Maps Supabase Auth users to roles)
CREATE TABLE IF NOT EXISTS public.administrator_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL DEFAULT 'Chandramukhi Deb',
  role TEXT NOT NULL CHECK (role IN ('owner', 'editor')) DEFAULT 'owner',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helper function to verify admin membership cleanly in RLS
CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.administrator_accounts
    WHERE auth_user_id = auth.uid() AND is_active = true
  );
$$;

-- 2. SUPPORTERS
CREATE TABLE IF NOT EXISTS public.supporters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT,
  country TEXT DEFAULT 'IN',
  consent_recognition BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. CAMPAIGNS
CREATE TABLE IF NOT EXISTS public.campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  goal_amount_inr NUMERIC(12, 2) NOT NULL DEFAULT 0,
  raised_amount_inr NUMERIC(12, 2) NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. CONTRIBUTIONS
CREATE TABLE IF NOT EXISTS public.contributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supporter_id UUID REFERENCES public.supporters(id) ON DELETE SET NULL,
  campaign_id UUID REFERENCES public.campaigns(id) ON DELETE SET NULL,
  supporter_name TEXT NOT NULL DEFAULT 'Well-Wisher',
  supporter_email TEXT,
  amount_inr NUMERIC(12, 2) NOT NULL CHECK (amount_inr > 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  payment_method TEXT NOT NULL DEFAULT 'UPI',
  transaction_ref TEXT,
  gateway_payment_id TEXT UNIQUE,
  is_recurring BOOLEAN NOT NULL DEFAULT false,
  is_anonymous BOOLEAN NOT NULL DEFAULT false,
  show_publicly BOOLEAN NOT NULL DEFAULT true,
  message TEXT,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  verified_at TIMESTAMPTZ
);

-- Public-safe view (Never exposes supporter emails or private transaction references)
CREATE OR REPLACE VIEW public.public_supporters_wall AS
SELECT
  id,
  campaign_id,
  CASE WHEN is_anonymous THEN 'A Grateful Well-Wisher' ELSE supporter_name END AS display_name,
  amount_inr,
  currency,
  message,
  created_at
FROM public.contributions
WHERE status = 'approved' AND show_publicly = true;

-- 5. NEWSLETTER SUBSCRIBERS (Duplicate prevention via unique lowercase email)
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  name TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  consent_given BOOLEAN NOT NULL DEFAULT false CHECK (consent_given = true),
  consent_timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  status TEXT NOT NULL CHECK (status IN ('active', 'unsubscribed')) DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_newsletter_email_lower ON public.newsletter_subscribers (LOWER(email));

-- 6. CONTACT MESSAGES
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  consent_given BOOLEAN NOT NULL DEFAULT false CHECK (consent_given = true),
  is_resolved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. COLLABORATION ENQUIRIES
CREATE TABLE IF NOT EXISTS public.collaboration_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  enquiry_type TEXT NOT NULL DEFAULT 'collaboration',
  organization TEXT,
  proposal TEXT NOT NULL,
  consent_given BOOLEAN NOT NULL DEFAULT false CHECK (consent_given = true),
  status TEXT NOT NULL CHECK (status IN ('new', 'reviewing', 'archived')) DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. CONTENT CATEGORIES
CREATE TABLE IF NOT EXISTS public.content_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. MEDIA GALLERY
CREATE TABLE IF NOT EXISTS public.media_gallery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Portraits',
  src TEXT NOT NULL,
  caption TEXT,
  alt_text TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. SOCIAL LINKS
CREATE TABLE IF NOT EXISTS public.social_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  platform TEXT NOT NULL,
  handle TEXT,
  url TEXT,
  icon TEXT,
  enabled BOOLEAN NOT NULL DEFAULT true,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 11. WEBSITE SETTINGS
CREATE TABLE IF NOT EXISTS public.website_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
-- ============================================================================
ALTER TABLE public.administrator_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.supporters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collaboration_enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (Strictly non-private data only)
CREATE POLICY "Public read active campaigns" ON public.campaigns FOR SELECT USING (is_active = true);
CREATE POLICY "Public read categories" ON public.content_categories FOR SELECT USING (true);
CREATE POLICY "Public read published gallery" ON public.media_gallery FOR SELECT USING (is_published = true);
CREATE POLICY "Public read enabled social links" ON public.social_links FOR SELECT USING (enabled = true);
CREATE POLICY "Public read website settings" ON public.website_settings FOR SELECT USING (true);
CREATE POLICY "Public read approved contributions" ON public.contributions FOR SELECT USING (status = 'approved' AND show_publicly = true);

-- Public Insert Policies (Write-only submissions; cannot read other visitors' records)
CREATE POLICY "Public submit contact" ON public.contact_messages FOR INSERT WITH CHECK (consent_given = true);
CREATE POLICY "Public submit collaboration" ON public.collaboration_enquiries FOR INSERT WITH CHECK (consent_given = true);
CREATE POLICY "Public subscribe newsletter" ON public.newsletter_subscribers FOR INSERT WITH CHECK (consent_given = true);
CREATE POLICY "Public submit pending contribution" ON public.contributions FOR INSERT WITH CHECK (status = 'pending');

-- Admin Full Access Policies
CREATE POLICY "Admin full access admins" ON public.administrator_accounts FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access supporters" ON public.supporters FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access campaigns" ON public.campaigns FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access contributions" ON public.contributions FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access newsletter" ON public.newsletter_subscribers FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access contacts" ON public.contact_messages FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access collaborations" ON public.collaboration_enquiries FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access categories" ON public.content_categories FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access gallery" ON public.media_gallery FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access socials" ON public.social_links FOR ALL USING (public.is_platform_admin());
CREATE POLICY "Admin full access settings" ON public.website_settings FOR ALL USING (public.is_platform_admin());

-- ============================================================================
-- AUTOMATIC CAMPAIGN TOTAL RECALCULATION TRIGGER
-- ============================================================================
CREATE OR REPLACE FUNCTION public.refresh_campaign_total()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  target_campaign UUID;
BEGIN
  target_campaign := COALESCE(NEW.campaign_id, OLD.campaign_id);
  IF target_campaign IS NOT NULL THEN
    UPDATE public.campaigns
    SET raised_amount_inr = COALESCE((
      SELECT SUM(amount_inr) FROM public.contributions
      WHERE campaign_id = target_campaign AND status = 'approved'
    ), 0),
    updated_at = now()
    WHERE id = target_campaign;
  END IF;
  RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_refresh_campaign_total ON public.contributions;
CREATE TRIGGER trg_refresh_campaign_total
AFTER INSERT OR UPDATE OR DELETE ON public.contributions
FOR EACH ROW EXECUTE FUNCTION public.refresh_campaign_total();

-- ============================================================================
-- SEED INITIAL CAMPAIGNS & SOCIAL LINKS
-- ============================================================================
INSERT INTO public.campaigns (title, slug, description, goal_amount_inr)
VALUES
  ('Sacred Stories & Devotional Video Production', 'sacred-stories-production', 'Supporting audio, lighting, research, and Bengali-English subtitle production for Devi series and Sacred Conversations.', 50000),
  ('51 Shakti Peethas Research & Travel Archive', 'shakti-peethas-archive', 'Documenting temple heritage, regional oral traditions, and respectful cultural photography across Shakti Peethas.', 75000)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.content_categories (name, slug, description, sort_order)
VALUES
  ('Devi & Shakti', 'devi-shakti', 'Durga, Kali, Ten Mahavidyas & Shakta philosophy', 1),
  ('Sacred Conversations', 'sacred-conversations', 'Rational spirituality, dignity & thoughtful dialogue', 2),
  ('Radha-Krishna Bhakti', 'radha-krishna-bhakti', 'Gopi & Sakhi bhava, Padavali Kirtan & Gita', 3),
  ('Bengali Heritage & Sringar', 'bengali-heritage', 'Sarees, Solah Shringar, alta, sindoor & home rituals', 4)
ON CONFLICT (slug) DO NOTHING;
