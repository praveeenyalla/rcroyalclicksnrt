/*
  # Create Portfolio Images Management System

  1. New Tables
    - `portfolio_images`
      - `id` (uuid, primary key) - Unique identifier for each image
      - `title` (text) - Image title
      - `description` (text) - Image description
      - `category` (text) - Auto-detected category (wedding, portrait, maternity, fashion, event, album)
      - `image_url` (text) - URL to the uploaded image
      - `thumbnail_url` (text, nullable) - URL to thumbnail version
      - `ai_confidence` (numeric) - Confidence score of AI categorization (0-100)
      - `likes_count` (integer) - Number of likes, default 0
      - `is_featured` (boolean) - Whether to feature this image, default false
      - `sort_order` (integer) - Manual sorting order, default 0
      - `created_at` (timestamptz) - Upload timestamp
      - `updated_at` (timestamptz) - Last update timestamp
    
    - `admin_users`
      - `id` (uuid, primary key) - User ID from auth.users
      - `email` (text, unique) - Admin email
      - `created_at` (timestamptz) - Account creation time
  
  2. Security
    - Enable RLS on both tables
    - Public read access for portfolio_images
    - Admin-only write access for portfolio_images
    - Admin-only access for admin_users table
  
  3. Indexes
    - Index on category for fast filtering
    - Index on created_at for chronological sorting
    - Index on sort_order for manual ordering
*/

-- Create portfolio_images table
CREATE TABLE IF NOT EXISTS portfolio_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('wedding', 'portrait', 'maternity', 'fashion', 'event', 'album')),
  image_url text NOT NULL,
  thumbnail_url text,
  ai_confidence numeric DEFAULT 0 CHECK (ai_confidence >= 0 AND ai_confidence <= 100),
  likes_count integer DEFAULT 0 CHECK (likes_count >= 0),
  is_featured boolean DEFAULT false,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE portfolio_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Portfolio images policies (public read, admin write)
CREATE POLICY "Anyone can view portfolio images"
  ON portfolio_images FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Admins can insert portfolio images"
  ON portfolio_images FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can update portfolio images"
  ON portfolio_images FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

CREATE POLICY "Admins can delete portfolio images"
  ON portfolio_images FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

-- Admin users policies (admin only)
CREATE POLICY "Admins can view admin users"
  ON admin_users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM admin_users
      WHERE admin_users.id = auth.uid()
    )
  );

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_portfolio_images_category ON portfolio_images(category);
CREATE INDEX IF NOT EXISTS idx_portfolio_images_created_at ON portfolio_images(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_portfolio_images_sort_order ON portfolio_images(sort_order);
CREATE INDEX IF NOT EXISTS idx_portfolio_images_featured ON portfolio_images(is_featured) WHERE is_featured = true;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_portfolio_images_updated_at
  BEFORE UPDATE ON portfolio_images
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
