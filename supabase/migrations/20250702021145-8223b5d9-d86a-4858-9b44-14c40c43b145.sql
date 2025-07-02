
-- Create profiles table to store user information and roles
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name text,
  email text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create books table for book collection
CREATE TABLE public.books (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  author text NOT NULL,
  category text NOT NULL,
  description text,
  cover_url text,
  pdf_url text,
  rating numeric(2,1) DEFAULT 0,
  total_reviews integer DEFAULT 0,
  published_year integer,
  isbn text,
  pages integer,
  language text DEFAULT 'Indonesian',
  status text DEFAULT 'available' CHECK (status IN ('available', 'borrowed', 'maintenance')),
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create reading_history table to track user reading activity
CREATE TABLE public.reading_history (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  book_id uuid REFERENCES public.books(id) ON DELETE CASCADE NOT NULL,
  status text DEFAULT 'reading' CHECK (status IN ('reading', 'completed', 'bookmarked')),
  progress integer DEFAULT 0,
  started_at timestamp with time zone DEFAULT timezone('utc'::text, now()),
  completed_at timestamp with time zone,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, book_id)
);

-- Create book_reviews table
CREATE TABLE public.book_reviews (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  book_id uuid REFERENCES public.books(id) ON DELETE CASCADE NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  review_text text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, book_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reading_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.book_reviews ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create RLS policies for books
CREATE POLICY "Anyone can view books" ON public.books
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage books" ON public.books
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create RLS policies for reading_history
CREATE POLICY "Users can view their own reading history" ON public.reading_history
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own reading history" ON public.reading_history
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all reading history" ON public.reading_history
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Create RLS policies for book_reviews
CREATE POLICY "Anyone can view reviews" ON public.book_reviews
  FOR SELECT USING (true);

CREATE POLICY "Users can manage their own reviews" ON public.book_reviews
  FOR ALL USING (auth.uid() = user_id);

-- Create function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, role)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.email, 'user');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger to automatically create profile when user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample books data
INSERT INTO public.books (title, author, category, description, rating, published_year, pages) VALUES
('Laskar Pelangi', 'Andrea Hirata', 'Sastra Indonesia', 'Novel tentang perjuangan anak-anak Belitung untuk mendapatkan pendidikan', 4.5, 2005, 529),
('Bumi Manusia', 'Pramoedya Ananta Toer', 'Sastra Indonesia', 'Novel sejarah tentang kehidupan di masa kolonial Belanda', 4.8, 1980, 535),
('Filosofi Teras', 'Henry Manampiring', 'Filosofi', 'Pengantar filosofi Stoikisme untuk kehidupan sehari-hari', 4.3, 2018, 320),
('Sapiens', 'Yuval Noah Harari', 'Sejarah', 'Sejarah singkat umat manusia dari zaman batu hingga era digital', 4.6, 2011, 443),
('Atomic Habits', 'James Clear', 'Pengembangan Diri', 'Cara membangun kebiasaan baik dan menghilangkan kebiasaan buruk', 4.7, 2018, 320),
('The Art of War', 'Sun Tzu', 'Strategi', 'Klasik strategi militer dan bisnis dari Tiongkok kuno', 4.2, -500, 273),
('Rich Dad Poor Dad', 'Robert Kiyosaki', 'Keuangan', 'Pelajaran tentang literasi keuangan dari dua figur ayah', 4.1, 1997, 336),
('Negeri 5 Menara', 'Ahmad Fuadi', 'Sastra Indonesia', 'Kisah inspiratif tentang pendidikan dan persahabatan di pesantren', 4.4, 2009, 424);

-- Create admin user (this will be handled by the trigger automatically when someone signs up)
-- The admin role will need to be set manually in the database after signup
