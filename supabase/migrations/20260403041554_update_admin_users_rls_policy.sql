/*
  # Fix admin_users RLS policy

  Updates the RLS policy for admin_users table to allow any authenticated user to check if they are an admin,
  while still protecting the data from public access.
*/

DROP POLICY IF EXISTS "Admins can view admin users" ON admin_users;

CREATE POLICY "Authenticated users can check if they are admins"
  ON admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);
