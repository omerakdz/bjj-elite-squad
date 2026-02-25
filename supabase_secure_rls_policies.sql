-- ============================================
-- SECURE RLS POLICIES
-- ============================================
-- This script secures the database by removing public write access
-- Only server-side API routes with service role key can modify data
-- Public users can only read data

-- ============================================
-- FIGHTERS TABLE
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public read access to fighters" ON fighters;
DROP POLICY IF EXISTS "Allow public insert to fighters" ON fighters;
DROP POLICY IF EXISTS "Allow public update to fighters" ON fighters;
DROP POLICY IF EXISTS "Allow public delete from fighters" ON fighters;

-- Enable RLS
ALTER TABLE fighters ENABLE ROW LEVEL SECURITY;

-- Allow public READ-only access
CREATE POLICY "Allow public read access to fighters"
    ON fighters
    FOR SELECT
    TO public
    USING (true);

-- ============================================
-- GALLERY_SECTIONS TABLE
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public read access to gallery_sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public insert to gallery_sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public update to gallery_sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public delete from gallery_sections" ON gallery_sections;

-- Enable RLS
ALTER TABLE gallery_sections ENABLE ROW LEVEL SECURITY;

-- Allow public READ-only access
CREATE POLICY "Allow public read access to gallery_sections"
    ON gallery_sections
    FOR SELECT
    TO public
    USING (true);

-- ============================================
-- GALLERY_IMAGES TABLE
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Allow public read access to gallery_images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public insert to gallery_images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public update to gallery_images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public delete from gallery_images" ON gallery_images;

-- Enable RLS
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Allow public READ-only access
CREATE POLICY "Allow public read access to gallery_images"
    ON gallery_images
    FOR SELECT
    TO public
    USING (true);

-- ============================================
-- STORAGE POLICIES - Fighters Bucket
-- ============================================

-- Drop existing policies
DROP POLICY IF EXISTS "Public Read Fighters" ON storage.objects;
DROP POLICY IF EXISTS "Public Access Fighters" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Fighters" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete Fighters" ON storage.objects;

-- Allow public READ-only access to fighters bucket
CREATE POLICY "Public Read Fighters"
    ON storage.objects
    FOR SELECT
    TO public
    USING (bucket_id = 'fighters');

-- ============================================
-- STORAGE POLICIES - Gallery Bucket
-- ============================================

-- Drop existing policies  
DROP POLICY IF EXISTS "Public Read Gallery" ON storage.objects;
DROP POLICY IF EXISTS "Public Access Gallery" ON storage.objects;
DROP POLICY IF EXISTS "Public Upload Gallery" ON storage.objects;
DROP POLICY IF EXISTS "Public Delete Gallery" ON storage.objects;

-- Allow public READ-only access to gallery bucket
CREATE POLICY "Public Read Gallery"
    ON storage.objects
    FOR SELECT
    TO public
    USING (bucket_id = 'gallery');

-- ============================================
-- VERIFICATION
-- ============================================
-- To verify the policies are correct, run:
-- SELECT * FROM pg_policies WHERE tablename IN ('fighters', 'gallery_sections', 'gallery_images');
