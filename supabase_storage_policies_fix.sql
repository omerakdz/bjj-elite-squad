-- Supabase Storage Policies Fix
-- Run dit in Supabase SQL Editor om upload permissions te fixen

-- Drop oude policies als ze bestaan
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Allow public uploads" ON storage.objects;
DROP POLICY IF EXISTS "Allow public updates" ON storage.objects;
DROP POLICY IF EXISTS "Allow public deletes" ON storage.objects;

-- Policy: Iedereen kan files BEKIJKEN (SELECT)
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id IN ('fighters', 'gallery'));

-- Policy: Iedereen kan files UPLOADEN (INSERT)
CREATE POLICY "Public upload access"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id IN ('fighters', 'gallery'));

-- Policy: Iedereen kan files UPDATEN (UPDATE)
CREATE POLICY "Public update access"
ON storage.objects FOR UPDATE
TO public
USING (bucket_id IN ('fighters', 'gallery'))
WITH CHECK (bucket_id IN ('fighters', 'gallery'));

-- Policy: Iedereen kan files VERWIJDEREN (DELETE)
CREATE POLICY "Public delete access"
ON storage.objects FOR DELETE
TO public
USING (bucket_id IN ('fighters', 'gallery'));

-- Verificatie: Check of policies zijn aangemaakt
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd
FROM pg_policies 
WHERE tablename = 'objects' 
AND schemaname = 'storage';
