
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string | null;
  cover_url: string | null;
  pdf_url: string | null;
  rating: number | null;
  total_reviews: number | null;
  published_year: number | null;
  isbn: string | null;
  pages: number | null;
  language: string | null;
  status: string | null;
  created_at: string;
  updated_at: string;
}

export interface BookInput {
  title: string;
  author: string;
  category: string;
  description?: string;
  cover_url?: string;
  pdf_url?: string;
  published_year?: number;
  isbn?: string;
  pages?: number;
  language?: string;
  status?: string;
}

export const useBooks = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { session } = useAuth();

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching books:', error);
        setError(error.message);
        return;
      }

      setBooks(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const addBook = async (bookData: BookInput) => {
    try {
      const { data, error } = await supabase
        .from('books')
        .insert(bookData)
        .select()
        .single();

      if (error) {
        console.error('Error adding book:', error);
        throw error;
      }

      setBooks(prev => [data, ...prev]);
      return { data, error: null };
    } catch (error) {
      console.error('Error adding book:', error);
      return { data: null, error };
    }
  };

  const updateBook = async (id: string, updates: Partial<BookInput>) => {
    try {
      const { data, error } = await supabase
        .from('books')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating book:', error);
        throw error;
      }

      setBooks(prev => prev.map(book => book.id === id ? data : book));
      return { data, error: null };
    } catch (error) {
      console.error('Error updating book:', error);
      return { data: null, error };
    }
  };

  const deleteBook = async (id: string) => {
    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting book:', error);
        throw error;
      }

      setBooks(prev => prev.filter(book => book.id !== id));
      return { error: null };
    } catch (error) {
      console.error('Error deleting book:', error);
      return { error };
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [session]);

  return {
    books,
    loading,
    error,
    fetchBooks,
    addBook,
    updateBook,
    deleteBook,
  };
};
