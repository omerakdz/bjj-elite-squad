-- Gallery Tables for BJJ Elite Squad
-- Run this SQL in your Supabase SQL Editor after the main schema

-- Create gallery_sections table
CREATE TABLE IF NOT EXISTS gallery_sections (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id BIGSERIAL PRIMARY KEY,
  section_id BIGINT NOT NULL REFERENCES gallery_sections(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  FOREIGN KEY (section_id) REFERENCES gallery_sections(id)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS gallery_sections_order_idx ON gallery_sections(order_index);
CREATE INDEX IF NOT EXISTS gallery_images_section_idx ON gallery_images(section_id);
CREATE INDEX IF NOT EXISTS gallery_images_order_idx ON gallery_images(order_index);

-- Enable Row Level Security
ALTER TABLE gallery_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (prevents duplicate errors)
DROP POLICY IF EXISTS "Allow public read access to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public read access to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public insert to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public update to sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public delete from sections" ON gallery_sections;
DROP POLICY IF EXISTS "Allow public insert to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public update to images" ON gallery_images;
DROP POLICY IF EXISTS "Allow public delete from images" ON gallery_images;

-- Policies for public read access
CREATE POLICY "Allow public read access to sections" ON gallery_sections
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access to images" ON gallery_images
  FOR SELECT USING (true);

-- Policies for public write access (change later with authentication)
CREATE POLICY "Allow public insert to sections" ON gallery_sections
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update to sections" ON gallery_sections
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete from sections" ON gallery_sections
  FOR DELETE USING (true);

CREATE POLICY "Allow public insert to images" ON gallery_images
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update to images" ON gallery_images
  FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Allow public delete from images" ON gallery_images
  FOR DELETE USING (true);

-- Drop existing trigger if exists (prevents duplicate errors)
DROP TRIGGER IF EXISTS update_gallery_sections_updated_at ON gallery_sections;

-- Trigger for gallery_sections updated_at
CREATE TRIGGER update_gallery_sections_updated_at
  BEFORE UPDATE ON gallery_sections
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Add comments
COMMENT ON TABLE gallery_sections IS 'Gallery sections/categories for BJJ Elite Squad';
COMMENT ON TABLE gallery_images IS 'Images within gallery sections with slideshow support';
