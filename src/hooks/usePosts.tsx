
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  cover_image_url: string | null;
  author_id: string;
  status: string | null;
  category: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PostInput {
  title: string;
  content: string;
  excerpt?: string;
  cover_image_url?: string;
  status?: string;
  category?: string;
  published_at?: string;
}

export const usePosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { session, user } = useAuth();

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching posts:', error);
        setError(error.message);
        return;
      }

      setPosts(data || []);
      setError(null);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (postData: PostInput) => {
    try {
      if (!user) throw new Error('User not authenticated');

      const postWithAuthor = {
        ...postData,
        author_id: user.id,
      };

      const { data, error } = await supabase
        .from('posts')
        .insert(postWithAuthor)
        .select()
        .single();

      if (error) {
        console.error('Error adding post:', error);
        throw error;
      }

      setPosts(prev => [data, ...prev]);
      return { data, error: null };
    } catch (error) {
      console.error('Error adding post:', error);
      return { data: null, error };
    }
  };

  const updatePost = async (id: string, updates: Partial<PostInput>) => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating post:', error);
        throw error;
      }

      setPosts(prev => prev.map(post => post.id === id ? data : post));
      return { data, error: null };
    } catch (error) {
      console.error('Error updating post:', error);
      return { data: null, error };
    }
  };

  const deletePost = async (id: string) => {
    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting post:', error);
        throw error;
      }

      setPosts(prev => prev.filter(post => post.id !== id));
      return { error: null };
    } catch (error) {
      console.error('Error deleting post:', error);
      return { error };
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [session]);

  return {
    posts,
    loading,
    error,
    fetchPosts,
    addPost,
    updatePost,
    deletePost,
  };
};
