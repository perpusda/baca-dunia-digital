
-- Drop existing problematic policies
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

-- Recreate policies without recursion
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- Simple admin policy without subquery to profiles table
CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    auth.jwt() ->> 'role' = 'admin' OR 
    auth.uid() = id
  );

-- Also fix the books policy that might cause similar issues
DROP POLICY IF EXISTS "Admins can manage books" ON public.books;
CREATE POLICY "Admins can manage books" ON public.books
  FOR ALL USING (
    auth.jwt() ->> 'role' = 'admin'
  );

-- Fix posts policies
DROP POLICY IF EXISTS "Admins can manage all posts" ON public.posts;
CREATE POLICY "Admins can manage all posts" ON public.posts
  FOR ALL USING (
    auth.jwt() ->> 'role' = 'admin'
  );

-- Fix reading_history policies
DROP POLICY IF EXISTS "Admins can view all reading history" ON public.reading_history;
CREATE POLICY "Admins can view all reading history" ON public.reading_history
  FOR SELECT USING (
    auth.jwt() ->> 'role' = 'admin' OR
    auth.uid() = user_id
  );
