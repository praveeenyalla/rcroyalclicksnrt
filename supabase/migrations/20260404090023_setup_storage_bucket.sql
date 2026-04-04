/*
  # Setup Storage Bucket

  1. Create 'images' storage bucket for portfolio image uploads
  2. Enable public access to the bucket
  3. Set up RLS policies for bucket access
  4. Allow authenticated users to upload images
*/

INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('images', 'images', true, 10485760)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Anyone can view portfolio images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'images');

CREATE POLICY "Authenticated users can upload to images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update their uploads"
  ON storage.objects
  FOR UPDATE
  WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete their uploads"
  ON storage.objects
  FOR DELETE
  USING (bucket_id = 'images' AND auth.role() = 'authenticated');
