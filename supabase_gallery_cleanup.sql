-- Gallery Cleanup Script - BJJ Elite Squad
-- Run dit script om de gallery tabellen te verwijderen
-- Daarna kun je supabase_gallery.sql opnieuw runnen

-- Drop policies first (because they depend on tables)
DROP POLICY IF EXISTS "Allow public read access to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public read access to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public insert to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public update to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public delete from sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public insert to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public update to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public delete from images" ON gallery_images;

-- Drop triggers
DROP TRIGGER IF EXISTS update_gallery_sections_updated_at ON gallery_sections;

-- Drop indexes
DROP INDEX IF EXISTS gallery_sections_order_idx;
DROP INDEX IF EXISTS gallery_images_section_idx;
DROP INDEX IF EXISTS gallery_images_order_idx;

-- Drop tables (CASCADE removes foreign key constraints automatically)
DROP TABLE IF EXISTS gallery_images CASCADE;
DROP TABLE IF EXISTS gallery_sections CASCADE;

-- Success message
SELECT 'Gallery tables verwijderd! Je kunt nu supabase_gallery.sql opnieuw runnen.' AS message;
