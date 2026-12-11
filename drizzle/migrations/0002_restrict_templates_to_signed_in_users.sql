DROP POLICY IF EXISTS "templates readable" ON public.templates;
CREATE POLICY "templates readable by authenticated users" ON public.templates
  FOR SELECT
  TO authenticated
  USING ((select auth.uid()) IS NOT NULL);
REVOKE SELECT ON TABLE public.templates FROM anon;
GRANT SELECT ON TABLE public.templates TO authenticated;