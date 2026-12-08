-- Project Monsoon Shield: Initial Schema, RLS Policies, and Secure Role Functions
-- Run this in your Supabase SQL Editor or via Supabase CLI migrations.

-- 1. Profiles (non-sensitive user preferences)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT '',
  preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi', 'mr', 'ur')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Protected User Roles (never directly editable by residents)
CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'resident' CHECK (role IN ('resident', 'authority', 'admin')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Authority Memberships (ward/jurisdiction assignments)
CREATE TABLE IF NOT EXISTS public.authority_memberships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  ward_name TEXT NOT NULL,
  approved_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, ward_name)
);

-- 4. Authority Access Requests (pending/approved/rejected)
CREATE TABLE IF NOT EXISTS public.authority_access_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  requested_ward TEXT NOT NULL,
  reason TEXT NOT NULL CHECK (char_length(reason) BETWEEN 5 AND 500),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  reviewed_by UUID REFERENCES auth.users(id),
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Reports (resident-submitted observations)
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('waterlogging', 'blocked_drain', 'submerged_hazard', 'other')),
  ward TEXT NOT NULL,
  description TEXT NOT NULL CHECK (char_length(description) BETWEEN 5 AND 1000),
  photo_path TEXT,
  status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'acknowledged', 'in_progress', 'resolved')),
  assigned_to UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Report Updates (authority timeline notes)
CREATE TABLE IF NOT EXISTS public.report_updates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id UUID NOT NULL REFERENCES public.reports(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('submitted', 'acknowledged', 'in_progress', 'resolved')),
  note TEXT NOT NULL CHECK (char_length(note) BETWEEN 1 AND 500),
  author_id UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_reports_owner_id ON public.reports(owner_id);
CREATE INDEX IF NOT EXISTS idx_reports_ward_status ON public.reports(ward, status);
CREATE INDEX IF NOT EXISTS idx_report_updates_report_id ON public.report_updates(report_id);
CREATE INDEX IF NOT EXISTS idx_authority_memberships_user_id ON public.authority_memberships(user_id);
CREATE INDEX IF NOT EXISTS idx_authority_requests_status ON public.authority_access_requests(status);

-- Helper Functions (SECURITY DEFINER)
CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role FROM public.user_roles WHERE user_id = auth.uid()),
    'resident'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_authority_for_ward(target_ward TEXT)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'
  ) OR (
    EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'authority')
    AND EXISTS (
      SELECT 1 FROM public.authority_memberships
      WHERE user_id = auth.uid() AND ward_name = target_ward
    )
  );
$$;

-- Trigger: Create profile & default resident role on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(NEW.email, '@', 1)));

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'resident')
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Admin-only RPC to approve/reject authority access requests
CREATE OR REPLACE FUNCTION public.approve_authority_request(request_id UUID, approve BOOLEAN)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  req RECORD;
BEGIN
  IF public.get_my_role() <> 'admin' THEN
    RAISE EXCEPTION 'Only admins can review authority access requests.';
  END IF;

  SELECT * INTO req FROM public.authority_access_requests WHERE id = request_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Request not found.';
  END IF;

  IF approve THEN
    UPDATE public.authority_access_requests
    SET status = 'approved', reviewed_by = auth.uid(), reviewed_at = NOW()
    WHERE id = request_id;

    UPDATE public.user_roles
    SET role = 'authority', updated_at = NOW()
    WHERE user_id = req.applicant_id AND role <> 'admin';

    INSERT INTO public.authority_memberships (user_id, ward_name, approved_by)
    VALUES (req.applicant_id, req.requested_ward, auth.uid())
    ON CONFLICT (user_id, ward_name) DO NOTHING;
  ELSE
    UPDATE public.authority_access_requests
    SET status = 'rejected', reviewed_by = auth.uid(), reviewed_at = NOW()
    WHERE id = request_id;
  END IF;
END;
$$;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authority_memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authority_access_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.report_updates ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- User Roles policies (read own role only; no client insert/update/delete)
CREATE POLICY "Users can read own role"
  ON public.user_roles FOR SELECT USING (auth.uid() = user_id);

-- Authority Memberships policies
CREATE POLICY "Authorities and admins can view memberships"
  ON public.authority_memberships FOR SELECT
  USING (auth.uid() = user_id OR public.get_my_role() = 'admin');

-- Authority Access Requests policies
CREATE POLICY "Applicants and admins can view requests"
  ON public.authority_access_requests FOR SELECT
  USING (auth.uid() = applicant_id OR public.get_my_role() = 'admin');
CREATE POLICY "Authenticated users can submit access request"
  ON public.authority_access_requests FOR INSERT
  WITH CHECK (auth.uid() = applicant_id AND status = 'pending');

-- Reports policies
CREATE POLICY "Residents read own reports; authorities read assigned ward reports"
  ON public.reports FOR SELECT
  USING (auth.uid() = owner_id OR public.is_authority_for_ward(ward));

CREATE POLICY "Residents insert own reports as submitted"
  ON public.reports FOR INSERT
  WITH CHECK (
    auth.uid() = owner_id
    AND status = 'submitted'
    AND assigned_to IS NULL
  );

CREATE POLICY "Authorities update reports in assigned wards"
  ON public.reports FOR UPDATE
  USING (public.is_authority_for_ward(ward))
  WITH CHECK (public.is_authority_for_ward(ward));

-- Report Updates policies
CREATE POLICY "Read updates for accessible reports"
  ON public.report_updates FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.reports r
      WHERE r.id = report_id
        AND (r.owner_id = auth.uid() OR public.is_authority_for_ward(r.ward))
    )
  );

CREATE POLICY "Authorities insert updates for assigned ward reports"
  ON public.report_updates FOR INSERT
  WITH CHECK (
    auth.uid() = author_id
    AND EXISTS (
      SELECT 1 FROM public.reports r
      WHERE r.id = report_id AND public.is_authority_for_ward(r.ward)
    )
  );

-- Private Storage Bucket for Report Photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('report-photos', 'report-photos', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users upload own report photos"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'report-photos'
    AND auth.role() = 'authenticated'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Owners and ward authorities view report photos"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'report-photos'
    AND (
      (storage.foldername(name))[1] = auth.uid()::text
      OR public.get_my_role() IN ('authority', 'admin')
    )
  );
