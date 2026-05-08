
-- Leads table
CREATE TABLE public.blueprint_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'home-offer-form',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.blueprint_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a blueprint lead"
  ON public.blueprint_leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON public.blueprint_leads FOR SELECT
  TO authenticated
  USING (true);

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_blueprint_leads_updated_at
  BEFORE UPDATE ON public.blueprint_leads
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Storage bucket for lead magnets (public read)
INSERT INTO storage.buckets (id, name, public)
VALUES ('lead-magnets', 'lead-magnets', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can read lead magnets"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'lead-magnets');

CREATE POLICY "Authenticated users can upload lead magnets"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'lead-magnets');

CREATE POLICY "Authenticated users can update lead magnets"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'lead-magnets');

CREATE POLICY "Authenticated users can delete lead magnets"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'lead-magnets');
