/*
  # Add Featured Section Support

  1. Changes
    - Add `featured_section` column to portfolio_images (values: 'all_work', NULL)
    - This allows admins to drag images into "All Work" featured section
    
  2. Updates
    - portfolio_images table updated with featured_section column
*/

ALTER TABLE portfolio_images
ADD COLUMN IF NOT EXISTS featured_section text DEFAULT NULL CHECK (featured_section IN ('all_work', NULL));

CREATE INDEX IF NOT EXISTS idx_portfolio_images_featured_section ON portfolio_images(featured_section) WHERE featured_section IS NOT NULL;
