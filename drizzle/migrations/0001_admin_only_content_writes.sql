DROP POLICY IF EXISTS "directions auth all" ON public.directions;
CREATE POLICY "directions admin all" ON public.directions FOR ALL TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
DROP POLICY IF EXISTS "instructors auth all" ON public.instructors;
CREATE POLICY "instructors admin all" ON public.instructors FOR ALL TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
DROP POLICY IF EXISTS "schedule auth all" ON public.schedule_classes;
CREATE POLICY "schedule admin all" ON public.schedule_classes FOR ALL TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
DROP POLICY IF EXISTS "admin-uploads owner insert" ON storage.objects;
DROP POLICY IF EXISTS "admin-uploads owner update" ON storage.objects;
DROP POLICY IF EXISTS "admin-uploads owner delete" ON storage.objects;
CREATE POLICY "admin-uploads admin insert" ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'admin-uploads' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "admin-uploads admin update" ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'admin-uploads' AND (select public.has_role((select auth.uid()), 'admin')))
WITH CHECK (bucket_id = 'admin-uploads' AND (select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "admin-uploads admin delete" ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'admin-uploads' AND (select public.has_role((select auth.uid()), 'admin')));