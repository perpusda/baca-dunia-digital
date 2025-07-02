
import React, { useState } from 'react';
import { usePosts } from '@/hooks/usePosts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Edit, Trash2, Save, X, Eye } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const AdminPosts = () => {
  const { posts, loading, addPost, updatePost, deletePost } = usePosts();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPost, setEditingPost] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    cover_image_url: '',
    status: 'draft',
    category: 'announcement'
  });

  const categories = [
    { value: 'announcement', label: 'Pengumuman' },
    { value: 'news', label: 'Berita' },
    { value: 'event', label: 'Event' },
    { value: 'update', label: 'Update' }
  ];

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      excerpt: '',
      cover_image_url: '',
      status: 'draft',
      category: 'announcement'
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const postData = {
      title: formData.title,
      content: formData.content,
      excerpt: formData.excerpt || undefined,
      cover_image_url: formData.cover_image_url || undefined,
      status: formData.status,
      category: formData.category,
      published_at: formData.status === 'published' ? new Date().toISOString() : undefined
    };

    if (editingPost) {
      const { error } = await updatePost(editingPost, postData);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal memperbarui postingan",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Postingan berhasil diperbarui",
        });
        setEditingPost(null);
      }
    } else {
      const { error } = await addPost(postData);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal menambahkan postingan",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Postingan berhasil ditambahkan",
        });
        setShowAddForm(false);
      }
    }
    
    resetForm();
  };

  const handleEdit = (post: any) => {
    setFormData({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt || '',
      cover_image_url: post.cover_image_url || '',
      status: post.status || 'draft',
      category: post.category || 'announcement'
    });
    setEditingPost(post.id);
    setShowAddForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus postingan ini?')) {
      const { error } = await deletePost(id);
      if (error) {
        toast({
          title: "Error",
          description: "Gagal menghapus postingan",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Berhasil",
          description: "Postingan berhasil dihapus",
        });
      }
    }
  };

  const getStatusBadge = (status: string) => {
    const colors = {
      draft: 'bg-gray-100 text-gray-800',
      published: 'bg-green-100 text-green-800',
      archived: 'bg-red-100 text-red-800'
    };
    
    const labels = {
      draft: 'Draft',
      published: 'Diterbitkan',
      archived: 'Diarsipkan'
    };

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${colors[status as keyof typeof colors]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Kelola Postingan</h2>
        <Button 
          onClick={() => {
            setShowAddForm(true);
            setEditingPost(null);
            resetForm();
          }}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Tambah Postingan
        </Button>
      </div>

      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingPost ? 'Edit Postingan' : 'Tambah Postingan Baru'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Judul *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Ringkasan
                </label>
                <Textarea
                  value={formData.excerpt}
                  onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                  rows={2}
                  placeholder="Ringkasan singkat postingan..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Konten *
                </label>
                <Textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={6}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Kategori
                  </label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Status
                  </label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Terbitkan</SelectItem>
                      <SelectItem value="archived">Arsipkan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  URL Gambar Cover
                </label>
                <Input
                  value={formData.cover_image_url}
                  onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  {editingPost ? 'Perbarui' : 'Simpan'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingPost(null);
                    resetForm();
                  }}
                  className="flex items-center gap-2"
                >
                  <X className="h-4 w-4" />
                  Batal
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{post.title}</h3>
                    {getStatusBadge(post.status || 'draft')}
                  </div>
                  {post.excerpt && (
                    <p className="text-gray-600 text-sm mb-2">{post.excerpt}</p>
                  )}
                  <div className="flex gap-4 text-xs text-gray-500">
                    <span>Kategori: {categories.find(c => c.value === post.category)?.label}</span>
                    <span>Dibuat: {new Date(post.created_at).toLocaleDateString('id-ID')}</span>
                    {post.published_at && (
                      <span>Diterbitkan: {new Date(post.published_at).toLocaleDateString('id-ID')}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(post)}
                    className="flex items-center gap-1"
                  >
                    <Edit className="h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(post.id)}
                    className="flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    Hapus
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
