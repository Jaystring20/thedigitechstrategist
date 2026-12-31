DROP POLICY IF EXISTS "Authenticated users can view leads" ON public.blueprint_leads;
DROP POLICY IF EXISTS "Anyone can submit a blueprint lead" ON public.blueprint_leads;
REVOKE SELECT ON TABLE public.blueprint_leads FROM anon, authenticated;
CREATE POLICY "Anyone can submit a valid blueprint lead"
  ON public.blueprint_leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    char_length(btrim(name)) BETWEEN 1 AND 100
    AND char_length(btrim(email)) BETWEEN 3 AND 255
    AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    AND source IN ('home-offer-form', 'offer-section')
  );