-- BJJ Elite Squad - Fighters Database Schema
-- Run this SQL in your Supabase SQL Editor

-- Create fighters table
CREATE TABLE IF NOT EXISTS fighters (
  id BIGSERIAL PRIMARY KEY,
  fighter_id INTEGER NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('kids', 'adults')),
  name TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age > 0 AND age < 150),
  belt TEXT NOT NULL,
  weight_class TEXT NOT NULL,
  specialty TEXT NOT NULL CHECK (specialty IN ('Gi', 'No-Gi', 'Gi & No-Gi')),
  image TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(fighter_id, category)
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS fighters_category_idx ON fighters(category);
CREATE INDEX IF NOT EXISTS fighters_fighter_id_idx ON fighters(fighter_id);

-- Create a function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to call the function
DROP TRIGGER IF EXISTS update_fighters_updated_at ON fighters;
CREATE TRIGGER update_fighters_updated_at
  BEFORE UPDATE ON fighters
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE fighters ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON fighters
  FOR SELECT
  USING (true);

-- Create policies for update (you can add authentication later)
CREATE POLICY "Allow public update access" ON fighters
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- Create policies for insert (you can add authentication later)
CREATE POLICY "Allow public insert access" ON fighters
  FOR INSERT
  WITH CHECK (true);

-- Optional: Add comment to table
COMMENT ON TABLE fighters IS 'Stores fighter information for BJJ Elite Squad members';
